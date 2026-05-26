"use client";
import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export default function AmbientBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let particles: Particle[] = [];
    let animationFrameId: number;
    let w = window.innerWidth;
    let h = window.innerHeight;

    let mouse = { x: -1000, y: -1000, radius: 200 };

    class Particle {
      x: number;
      y: number;
      baseX: number;
      baseY: number;
      vx: number;
      vy: number;
      size: number;
      baseColor: string;
      opacity: number;

      constructor(x: number, y: number) {
        // Add slight randomness to grid position
        this.x = x + (Math.random() - 0.5) * 20;
        this.y = y + (Math.random() - 0.5) * 20;
        this.baseX = this.x;
        this.baseY = this.y;
        this.vx = 0;
        this.vy = 0;
        this.size = Math.random() * 2 + 1.5;
        this.opacity = 0;
        
        // Vibrant color map based on position (Blue -> Purple -> Pink -> Orange)
        const hue = 200 + (this.x / w) * 160 + (this.y / h) * 40; 
        this.baseColor = `hsla(${hue % 360}, 100%, 75%`;
      }

      draw() {
        if (!ctx || this.opacity < 0.01) return;
        ctx.beginPath();
        
        // Calculate speed to determine dash length
        const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
        const trailLen = Math.min(speed * 2.5, 15);
        
        ctx.moveTo(this.x, this.y);
        
        if (speed > 0.2) {
          ctx.lineTo(this.x - (this.vx / speed) * trailLen, this.y - (this.vy / speed) * trailLen);
        } else {
          // Just a dot if barely moving
          ctx.lineTo(this.x + 0.1, this.y + 0.1); 
        }

        ctx.strokeStyle = `${this.baseColor}, ${this.opacity})`;
        ctx.lineWidth = this.size;
        ctx.lineCap = "round";
        ctx.stroke();
      }

      update() {
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        // Repulsion force and opacity from mouse
        if (distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius;
          // Calculate direction
          const dirX = dx / distance;
          const dirY = dy / distance;
          
          // Apply repulsion
          this.vx -= dirX * force * 1.5;
          this.vy -= dirY * force * 1.5;
          
          // Fade in when close
          this.opacity += (force - this.opacity) * 0.2;
        } else {
          // Fade out when far
          this.opacity -= 0.02;
        }
        
        // Clamp opacity
        this.opacity = Math.max(0, Math.min(1, this.opacity));

        // Spring force returning to base position
        this.vx += (this.baseX - this.x) * 0.03;
        this.vy += (this.baseY - this.y) * 0.03;

        // Friction
        this.vx *= 0.88;
        this.vy *= 0.88;

        this.x += this.vx;
        this.y += this.vy;
      }
    }

    const init = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      w = canvas.width;
      h = canvas.height;
      particles = [];
      
      // Density of the grid
      const spacing = window.innerWidth < 768 ? 40 : 25; 
      
      for (let y = 0; y < h; y += spacing) {
        for (let x = 0; x < w; x += spacing) {
          particles.push(new Particle(x, y));
        }
      }
    };

    const animate = () => {
      // Clear canvas for next frame
      ctx.clearRect(0, 0, w, h);
      
      // Additive blending for a beautiful glowing effect when particles overlap
      ctx.globalCompositeOperation = "lighter";
      
      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }
      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate();

    const handleResize = () => {
      init();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    
    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseleave", handleMouseLeave); // use document to catch leaving the window

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      
      {/* Existing Glows to maintain the dark theme ambiance */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.3, 0.15],
          x: [0, 100, 0],
          y: [0, -50, 0],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-[20%] -left-[10%] w-[50vw] h-[50vw] rounded-full bg-fuchsia-600/20 blur-[120px]"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.1, 0.2, 0.1],
          x: [0, -100, 0],
          y: [0, 100, 0],
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[40%] -right-[10%] w-[60vw] h-[60vw] rounded-full bg-cyan-600/20 blur-[150px]"
      />
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.1, 0.3, 0.1],
          x: [0, 50, 0],
          y: [0, 50, 0],
        }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-[20%] left-[20%] w-[50vw] h-[50vw] rounded-full bg-indigo-600/20 blur-[120px]"
      />

      {/* Interactive Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none"
      />
    </div>
  );
}
