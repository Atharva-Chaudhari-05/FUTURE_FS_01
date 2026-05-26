"use client";

import React, { useRef, useEffect, useState, useCallback } from "react";
import { useMotionValue, useSpring, useMotionValueEvent } from "framer-motion";
import Overlay from "./Overlay";

const FRAME_COUNT = 160;

// Defines the progress stops for each click section
// Section 0: Name (12.5% progress)
// Section 1: Branch (37.5% progress)
// Section 2: Intern (62.5% progress)
// Section 3: Bridging (87.5% progress)
const STOPS = [0.125, 0.375, 0.625, 0.875];

const currentFrameIndex = (progress: number) => {
  return Math.min(FRAME_COUNT - 1, Math.floor(progress * FRAME_COUNT));
};

const getFramePath = (index: number) => {
  const paddedIndex = index.toString().padStart(3, "0");
  return `/sequence/frame_${paddedIndex}_delay-0.05s.png`;
};

export default function ScrollyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Custom progress state instead of scroll
  const progressValue = useMotionValue(0);
  const smoothProgress = useSpring(progressValue, { stiffness: 40, damping: 20 });
  const [currentStep, setCurrentStep] = useState(0);

  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);

  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      img.src = getFramePath(i);
      img.onload = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          imagesRef.current = loadedImages;
          setImagesLoaded(true);
        }
      };
      // fallback in case of load error to not break the entire sequence
      img.onerror = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          imagesRef.current = loadedImages;
          setImagesLoaded(true);
        }
      };
      loadedImages.push(img);
    }
  }, []);

  const drawImage = useCallback((index: number) => {
    if (!canvasRef.current || !imagesRef.current[index]) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imagesRef.current[index];

    // Object-fit: cover math
    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;

    let drawWidth = canvas.width;
    let drawHeight = canvas.height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawHeight = canvas.width / imgRatio;
      offsetY = (canvas.height - drawHeight) / 2;
    } else {
      drawWidth = canvas.height * imgRatio;
      offsetX = (canvas.width - drawWidth) / 2;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      
      const handleResize = () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        drawImage(currentFrameIndex(smoothProgress.get()));
      };

      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, [imagesLoaded, drawImage, smoothProgress]);

  // Redraw canvas whenever smoothProgress changes
  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (imagesLoaded) {
      requestAnimationFrame(() => {
        drawImage(currentFrameIndex(latest));
      });
    }
  });

  // Initial draw and initial progress
  useEffect(() => {
    if (imagesLoaded) {
      progressValue.set(STOPS[0]); // Set to first stop immediately
      setTimeout(() => {
        drawImage(currentFrameIndex(STOPS[0]));
      }, 100);
    }
  }, [imagesLoaded, drawImage, progressValue]);

  // Handle Click anywhere to progress
  const handleAdvance = () => {
    if (currentStep < STOPS.length - 1) {
      const nextStep = currentStep + 1;
      setCurrentStep(nextStep);
      progressValue.set(STOPS[nextStep]);
    } else {
      // If at the end, scroll the page down past the hero section
      window.scrollBy({ top: window.innerHeight, behavior: "smooth" });
    }
  };

  // Reset sequence when user scrolls back to the top
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY < 50 && currentStep > 0) {
        setCurrentStep(0);
        progressValue.set(STOPS[0]);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [currentStep, progressValue]);

  return (
    <div 
      ref={containerRef} 
      className="relative w-full h-screen cursor-pointer overflow-hidden bg-black flex justify-center items-center"
      onClick={handleAdvance}
    >
      {/* Interaction Hint */}
      {imagesLoaded && currentStep < STOPS.length - 1 && (
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50 text-sm tracking-widest uppercase animate-pulse z-20 pointer-events-none">
          Click anywhere to continue
        </div>
      )}

      {/* Canvas for image sequence, scaled slightly to crop out any edge watermarks naturally */}
      <canvas ref={canvasRef} className="w-full h-full block z-0 scale-[1.05] transform origin-center" />

      {/* Overlay Text component driven by smooth progress */}
      <Overlay progress={smoothProgress} />
    </div>
  );
}
