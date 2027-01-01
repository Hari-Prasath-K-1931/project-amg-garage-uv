"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { MotionValue } from "framer-motion";

interface R15ScrollCanvasProps {
  scrollYProgress: MotionValue<number>;
  totalFrames: number;
  imageFolderPath: string;
  framePrefix?: string;
  frameExtension?: string;
  className?: string;
  onLoadedProgress?: (progress: number) => void;
}

/**
 * Memory-safe LRU + Blob-backed HD frame engine.
 * - Keeps compressed WebP Blobs in memory (~12-20 MB per bike, NOT ~1.9 GB RGBA).
 * - Permanently decodes every 10th keyframe (~23 keyframes) for instant jump scrubbing.
 * - Maintains a sliding LRU window of ~44 decoded frames centered on current scroll position.
 * - Uses standard Canvas 2D context (NO desynchronized: true, which causes blank flicker on Windows Chrome).
 * - Smooth exponential lerp inside rAF for silky 60fps wheel & trackpad motion.
 */

const blobCache = new Map<string, (Blob | null)[]>();

const MAX_DYNAMIC_DECODED = 44;
const KEYFRAME_STRIDE = 10;

export default function R15ScrollCanvas({
  scrollYProgress,
  totalFrames = 226,
  imageFolderPath = "/images/sequences/r15",
  framePrefix = "ezgif-frame-",
  frameExtension = ".webp",
  className = "",
  onLoadedProgress,
}: R15ScrollCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const ctxRef = useRef<CanvasRenderingContext2D | null>(null);
  const [loadPercentage, setLoadPercentage] = useState<number>(0);
  const [isReady, setIsReady] = useState<boolean>(false);

  const blobsRef = useRef<(Blob | null)[]>([]);
  const keyframeBitmapsRef = useRef<Map<number, ImageBitmap | HTMLImageElement>>(new Map());
  const lruBitmapsRef = useRef<Map<number, ImageBitmap | HTMLImageElement>>(new Map());
  const decodingSetRef = useRef<Set<number>>(new Set());

  const targetFrameRef = useRef<number>(0);
  const displayFrameRef = useRef<number>(0);
  const lastDrawnIndexRef = useRef<number>(-1);
  const rafRef = useRef<number | null>(null);
  const mountedRef = useRef<boolean>(true);
  const sessionIdRef = useRef<number>(0);
  const layoutRef = useRef<{ w: number; h: number; dpr: number }>({
    w: 0,
    h: 0,
    dpr: 1,
  });

  const getFrameUrl = useCallback(
    (index: number) => {
      const frameNum = index + 1;
      if (framePrefix.length > 0) {
        const padded = String(frameNum).padStart(3, "0");
        return `${imageFolderPath}/${framePrefix}${padded}${frameExtension}`;
      }
      return `${imageFolderPath}/${frameNum}${frameExtension}`;
    },
    [imageFolderPath, framePrefix, frameExtension]
  );

  const closeFrame = (frame: ImageBitmap | HTMLImageElement | undefined) => {
    if (frame && typeof ImageBitmap !== "undefined" && frame instanceof ImageBitmap) {
      try {
        frame.close();
      } catch {
        // ignore double-close
      }
    }
  };

  const getDecoded = useCallback((idx: number): ImageBitmap | HTMLImageElement | null => {
    const kf = keyframeBitmapsRef.current.get(idx);
    if (kf) return kf;
    const lru = lruBitmapsRef.current.get(idx);
    if (lru) {
      // Refresh LRU recency
      lruBitmapsRef.current.delete(idx);
      lruBitmapsRef.current.set(idx, lru);
      return lru;
    }
    return null;
  }, []);

  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const clientW = canvas.clientWidth || window.innerWidth;
    const clientH = canvas.clientHeight || window.innerHeight;
    const targetW = Math.round(clientW * dpr);
    const targetH = Math.round(clientH * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const ctx =
      ctxRef.current ||
      canvas.getContext("2d", {
        alpha: false,
      });
    if (ctx) {
      ctxRef.current = ctx;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "medium";
    }

    layoutRef.current = { w: clientW, h: clientH, dpr };
    lastDrawnIndexRef.current = -1;
  }, []);

  const drawFrame = useCallback(
    (frameIndex: number) => {
      const ctx = ctxRef.current;
      if (!ctx) return;
      const { w: clientW, h: clientH } = layoutRef.current;
      if (clientW === 0 || clientH === 0) return;

      let img = getDecoded(frameIndex);
      let drawnIndex = frameIndex;

      if (!img) {
        for (let offset = 1; offset < totalFrames; offset++) {
          const below = frameIndex - offset;
          if (below >= 0) {
            const candidate = getDecoded(below);
            if (candidate) {
              img = candidate;
              drawnIndex = below;
              break;
            }
          }
          const above = frameIndex + offset;
          if (above < totalFrames) {
            const candidate = getDecoded(above);
            if (candidate) {
              img = candidate;
              drawnIndex = above;
              break;
            }
          }
        }
      }

      if (!img) return;

      const imgW =
        typeof ImageBitmap !== "undefined" && img instanceof ImageBitmap
          ? img.width
          : (img as HTMLImageElement).naturalWidth;
      const imgH =
        typeof ImageBitmap !== "undefined" && img instanceof ImageBitmap
          ? img.height
          : (img as HTMLImageElement).naturalHeight;
      if (imgW === 0 || imgH === 0) return;

      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, clientW, clientH);

      const imgAspect = imgW / imgH;
      const canvasAspect = clientW / clientH;
      let drawW: number;
      let drawH: number;
      let drawX: number;
      let drawY: number;

      if (canvasAspect > imgAspect) {
        drawH = clientH;
        drawW = clientH * imgAspect;
        drawX = (clientW - drawW) * 0.5;
        drawY = 0;
      } else {
        drawW = clientW;
        drawH = clientW / imgAspect;
        drawX = 0;
        drawY = (clientH - drawH) * 0.5;
      }

      ctx.drawImage(img, drawX, drawY, drawW, drawH);
      lastDrawnIndexRef.current = drawnIndex;
    },
    [getDecoded, totalFrames]
  );

  // Decode a single frame from its cached Blob (low RAM via resize cap matching HD)
  const decodeBlob = useCallback(
    async (idx: number, sessionId: number, isKeyframe: boolean) => {
      if (
        idx < 0 ||
        idx >= totalFrames ||
        decodingSetRef.current.has(idx) ||
        keyframeBitmapsRef.current.has(idx) ||
        lruBitmapsRef.current.has(idx)
      ) {
        return;
      }

      const blob = blobsRef.current[idx];
      if (!blob) return;

      decodingSetRef.current.add(idx);
      try {
        let frame: ImageBitmap | HTMLImageElement;
        if (typeof createImageBitmap === "function") {
          try {
            // Decode crisp HD 1280px wide (uses 2.3x less GPU RAM than 1080p RGBA)
            frame = await createImageBitmap(blob, {
              resizeWidth: 1280,
              resizeQuality: "high",
            });
          } catch {
            frame = await createImageBitmap(blob);
          }
        } else {
          const url = URL.createObjectURL(blob);
          const img = new Image();
          img.decoding = "async";
          await new Promise<void>((resolve, reject) => {
            img.onload = () => resolve();
            img.onerror = () => reject(new Error("decode error"));
            img.src = url;
          });
          URL.revokeObjectURL(url);
          frame = img;
        }

        if (!mountedRef.current || sessionId !== sessionIdRef.current) {
          closeFrame(frame);
          return;
        }

        if (isKeyframe) {
          keyframeBitmapsRef.current.set(idx, frame);
        } else {
          lruBitmapsRef.current.set(idx, frame);
          // Evict oldest frame outside limit (protect frames very close to current view)
          const current = Math.round(targetFrameRef.current);
          while (lruBitmapsRef.current.size > MAX_DYNAMIC_DECODED) {
            let evictKey: number | null = null;
            const keys = Array.from(lruBitmapsRef.current.keys());
            for (let ki = 0; ki < keys.length; ki++) {
              const k = keys[ki];
              if (Math.abs(k - current) > 12) {
                evictKey = k;
                break;
              }
            }
            if (evictKey === null) {
              if (keys.length === 0) break;
              evictKey = keys[0];
            }
            const old = lruBitmapsRef.current.get(evictKey);
            lruBitmapsRef.current.delete(evictKey);
            closeFrame(old);
          }
        }

        // Redraw if this frame is right at the user's current position
        const wanted = Math.round(displayFrameRef.current);
        if (Math.abs(idx - wanted) <= 1 || lastDrawnIndexRef.current === -1) {
          drawFrame(wanted);
        }
      } catch {
        // ignore decode error
      } finally {
        decodingSetRef.current.delete(idx);
      }
    },
    [drawFrame, totalFrames]
  );

  // Prefetch a small neighborhood around target frame for butter-smooth scrubbing
  const prefetchAround = useCallback(
    (center: number, sessionId: number) => {
      const clampedCenter = Math.max(0, Math.min(totalFrames - 1, Math.round(center)));
      decodeBlob(clampedCenter, sessionId, clampedCenter % KEYFRAME_STRIDE === 0);
      for (let d = 1; d <= 10; d++) {
        const next = clampedCenter + d;
        const prev = clampedCenter - d;
        if (next < totalFrames) decodeBlob(next, sessionId, next % KEYFRAME_STRIDE === 0);
        if (prev >= 0) decodeBlob(prev, sessionId, prev % KEYFRAME_STRIDE === 0);
      }
    },
    [decodeBlob, totalFrames]
  );

  // Smooth exponential lerp rAF loop
  const kickLoop = useCallback(() => {
    if (rafRef.current !== null) return;

    const tick = () => {
      const target = targetFrameRef.current;
      const current = displayFrameRef.current;
      const diff = target - current;

      if (Math.abs(diff) > 0.05) {
        displayFrameRef.current = current + diff * 0.25;
      } else {
        displayFrameRef.current = target;
      }

      const idx = Math.min(
        totalFrames - 1,
        Math.max(0, Math.round(displayFrameRef.current))
      );

      if (idx !== lastDrawnIndexRef.current) {
        drawFrame(idx);
      }

      if (Math.abs(target - displayFrameRef.current) > 0.05) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [drawFrame, totalFrames]);

  // Load Blobs once per bike + eagerly decode keyframes & initial neighborhood
  useEffect(() => {
    mountedRef.current = true;
    const sessionId = ++sessionIdRef.current;
    syncCanvasSize();

    // Release any previous bike's decoded bitmaps cleanly
    keyframeBitmapsRef.current.forEach((f) => closeFrame(f));
    keyframeBitmapsRef.current.clear();
    lruBitmapsRef.current.forEach((f) => closeFrame(f));
    lruBitmapsRef.current.clear();
    decodingSetRef.current.clear();

    const initialProgress = Math.max(0, Math.min(1, scrollYProgress.get()));
    const initialIdx = Math.round(initialProgress * (totalFrames - 1));
    targetFrameRef.current = initialIdx;
    displayFrameRef.current = initialIdx;
    lastDrawnIndexRef.current = -1;

    const cacheKey = `${imageFolderPath}-${totalFrames}-${framePrefix}-${frameExtension}`;
    const cachedBlobs = blobCache.get(cacheKey);
    if (cachedBlobs && cachedBlobs.length === totalFrames) {
      blobsRef.current = cachedBlobs;
      setLoadPercentage(100);
      setIsReady(true);
      onLoadedProgress?.(100);
      // Decode keyframes & initial view
      for (let i = 0; i < totalFrames; i += KEYFRAME_STRIDE) {
        decodeBlob(i, sessionId, true);
      }
      prefetchAround(initialIdx, sessionId);
      return;
    }

    setIsReady(false);
    setLoadPercentage(0);
    const blobs: (Blob | null)[] = new Array(totalFrames).fill(null);
    blobsRef.current = blobs;

    // Priority order: initial frame, keyframes across whole spin, then fill-in
    const order: number[] = [];
    const seen = new Set<number>();
    const push = (i: number) => {
      if (i >= 0 && i < totalFrames && !seen.has(i)) {
        seen.add(i);
        order.push(i);
      }
    };
    push(initialIdx);
    push(0);
    push(totalFrames - 1);
    for (let i = 0; i < totalFrames; i += KEYFRAME_STRIDE) push(i);
    for (let i = 0; i < totalFrames; i++) push(i);

    let loadedCount = 0;
    let cursor = 0;

    const fetchOne = async (frameIdx: number) => {
      try {
        const res = await fetch(getFrameUrl(frameIdx));
        if (!res.ok) throw new Error("fetch failed");
        const blob = await res.blob();
        if (!mountedRef.current || sessionId !== sessionIdRef.current) return;
        blobs[frameIdx] = blob;

        // Decode keyframes & frames near current view immediately
        const isKF = frameIdx === 0 || frameIdx === totalFrames - 1 || frameIdx % KEYFRAME_STRIDE === 0;
        const isNear = Math.abs(frameIdx - Math.round(targetFrameRef.current)) <= 10;
        if (isKF || isNear) {
          await decodeBlob(frameIdx, sessionId, isKF);
        }
      } catch {
        // silent skip
      } finally {
        if (!mountedRef.current || sessionId !== sessionIdRef.current) return;
        loadedCount++;
        if (loadedCount === 1 || loadedCount % 8 === 0 || loadedCount === totalFrames) {
          const pct = Math.floor((loadedCount / totalFrames) * 100);
          setLoadPercentage(pct);
          onLoadedProgress?.(pct);
        }
        if (loadedCount >= Math.min(12, totalFrames)) {
          setIsReady(true);
        }
        if (loadedCount === totalFrames) {
          blobCache.set(cacheKey, blobs);
          setIsReady(true);
        }
      }
    };

    const concurrency = 6;
    const worker = async () => {
      while (mountedRef.current && sessionId === sessionIdRef.current && cursor < order.length) {
        const nextIdx = order[cursor++];
        await fetchOne(nextIdx);
      }
    };

    for (let w = 0; w < concurrency; w++) {
      worker();
    }

    return () => {
      mountedRef.current = false;
      keyframeBitmapsRef.current.forEach((f) => closeFrame(f));
      keyframeBitmapsRef.current.clear();
      lruBitmapsRef.current.forEach((f) => closeFrame(f));
      lruBitmapsRef.current.clear();
    };
  }, [
    imageFolderPath,
    totalFrames,
    framePrefix,
    frameExtension,
    getFrameUrl,
    onLoadedProgress,
    syncCanvasSize,
    decodeBlob,
    prefetchAround,
    scrollYProgress,
  ]);

  // Listen to scroll progress & resize
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (latestProgress: number) => {
      const clamped = Math.max(0, Math.min(1, latestProgress));
      const frameTarget = clamped * (totalFrames - 1);
      targetFrameRef.current = frameTarget;
      prefetchAround(frameTarget, sessionIdRef.current);
      kickLoop();
    });

    const handleResize = () => {
      syncCanvasSize();
      drawFrame(Math.round(displayFrameRef.current));
    };

    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      unsubscribe();
      window.removeEventListener("resize", handleResize);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [scrollYProgress, totalFrames, kickLoop, syncCanvasSize, drawFrame, prefetchAround]);

  return (
    <div
      className={`relative w-full h-full bg-[#000000] flex items-center justify-center select-none overflow-hidden ${className}`}
    >
      <canvas ref={canvasRef} className="w-full h-full block touch-none" />

      {/* Static CSS radial vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 75% 75% at 50% 50%, rgba(0,0,0,0) 58%, rgba(6,9,9,0.52) 100%)",
        }}
      />

      {/* Loading Bar (Logo Teal) */}
      {!isReady && (
        <div className="absolute inset-0 z-30 bg-[#060909]/92 backdrop-blur-sm flex flex-col items-center justify-center pointer-events-none p-6">
          <div className="flex flex-col items-center max-w-sm w-full">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[#22C9BC] animate-ping" />
              <span className="font-heading text-xs tracking-widest text-white uppercase font-bold">
                LOADING HD 360° SEQUENCE
              </span>
            </div>

            <div className="w-full h-1.5 bg-[#121A1A] rounded-full overflow-hidden border border-[#14A89C]/25 mb-2">
              <div
                className="h-full bg-gradient-to-r from-[#0E7C73] via-[#14A89C] to-[#22C9BC] transition-all duration-150 ease-out shadow-[0_0_12px_rgba(34,201,188,0.7)]"
                style={{ width: `${loadPercentage}%` }}
              />
            </div>

            <div className="w-full flex justify-between text-[11px] font-mono text-[#8AA6A4]">
              <span>BUFFERING: {loadPercentage}%</span>
              <span className="text-[#22C9BC]">HD READY</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
