import React from "react";
import { motion, MotionValue, useTransform } from "framer-motion";

interface OverlayProps {
  progress: MotionValue<number>;
}

export default function Overlay({ progress }: OverlayProps) {
  // Center: exactly 0.125
  const opacity1 = useTransform(progress, [0, 0.125, 0.25], [0, 1, 0]);
  const y1 = useTransform(progress, [0, 0.125, 0.25], [50, 0, -50]);

  // Left Aligned: exactly 0.375
  const opacity2 = useTransform(progress, [0.25, 0.375, 0.5], [0, 1, 0]);
  const y2 = useTransform(progress, [0.25, 0.375, 0.5], [50, 0, -50]);

  // Right Aligned: exactly 0.625
  const opacity3 = useTransform(progress, [0.5, 0.625, 0.75], [0, 1, 0]);
  const y3 = useTransform(progress, [0.5, 0.625, 0.75], [50, 0, -50]);

  // Center Aligned: exactly 0.875
  const opacity4 = useTransform(progress, [0.75, 0.875, 1], [0, 1, 0]);
  const y4 = useTransform(progress, [0.75, 0.875, 1], [50, 0, -50]);

  return (
    <div className="absolute inset-0 z-10 pointer-events-none text-white">
      {/* Section 1 (Center) */}
      <motion.div
        style={{ opacity: opacity1, y: y1 }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center p-8"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter mb-4 text-transparent bg-clip-text bg-gradient-to-b from-white to-white/60">
          Atharva Sanjay Chaudhari.
        </h1>
        <p className="text-xl md:text-3xl font-light tracking-wide text-white/80">
          Website Developer.
        </p>
      </motion.div>

      {/* Section 2 (Left Aligned) */}
      <motion.div
        style={{ opacity: opacity2, y: y2 }}
        className="absolute inset-0 flex flex-col justify-center items-start p-8 md:p-24"
      >
        <h2 className="text-2xl md:text-5xl lg:text-6xl font-bold tracking-tight max-w-4xl text-transparent bg-clip-text bg-gradient-to-r from-white to-white/60">
          B.Tech Computer Science Engineering @ Narsee Monjee Institute of Management Studies (NMIMS).
        </h2>
      </motion.div>

      {/* Section 3 (Right Aligned) */}
      <motion.div
        style={{ opacity: opacity3, y: y3 }}
        className="absolute inset-0 flex flex-col justify-center items-end text-right p-8 md:p-24"
      >
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight max-w-2xl text-transparent bg-clip-text bg-gradient-to-l from-white to-white/60">
          Intern at Future Interns.
        </h2>
      </motion.div>

      {/* Section 4 (Center Aligned) */}
      <motion.div
        style={{ opacity: opacity4, y: y4 }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 md:p-24"
      >
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight max-w-2xl text-transparent bg-clip-text bg-gradient-to-t from-white to-white/60">
          Bridging design and engineering.
        </h2>
      </motion.div>
    </div>
  );
}
