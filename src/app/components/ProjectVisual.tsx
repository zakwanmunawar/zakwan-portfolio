"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import type { MouseEvent } from "react";

type ProjectVisualProps = {
  videoSrc: string;
  posterSrc?: string;
  label: string;
};

export default function ProjectVisual({
  videoSrc,
  posterSrc,
  label,
}: ProjectVisualProps) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [3, -3]),
    {
      stiffness: 180,
      damping: 22,
    }
  );

  const rotateY = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-3, 3]),
    {
      stiffness: 180,
      damping: 22,
    }
  );

  const mediaX = useSpring(
    useTransform(mouseX, [-0.5, 0.5], [-5, 5]),
    {
      stiffness: 180,
      damping: 22,
    }
  );

  const mediaY = useSpring(
    useTransform(mouseY, [-0.5, 0.5], [-5, 5]),
    {
      stiffness: 180,
      damping: 22,
    }
  );

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      className="group relative aspect-video w-full overflow-hidden rounded-xl border border-white/10 bg-[#050608] shadow-[0_20px_50px_rgba(0,0,0,0.45)] transition-colors duration-300 hover:border-blue-400/50"
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1000,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Looping 5-second inference video */}
      <motion.div
        className="absolute inset-0"
        style={{
          x: mediaX,
          y: mediaY,
          scale: 1.02,
        }}
      >
        <video
          src={videoSrc}
          poster={posterSrc}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Subtle edge vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/15" />

      {/* HUD corners */}
      <div className="pointer-events-none absolute left-3 top-3 z-20 h-4 w-4 border-l border-t border-cyan-300/70" />
      <div className="pointer-events-none absolute right-3 top-3 z-20 h-4 w-4 border-r border-t border-cyan-300/70" />
      <div className="pointer-events-none absolute bottom-3 left-3 z-20 h-4 w-4 border-b border-l border-cyan-300/70" />
      <div className="pointer-events-none absolute bottom-3 right-3 z-20 h-4 w-4 border-b border-r border-cyan-300/70" />

      {/* Live feed status badge */}
      <div className="pointer-events-none absolute bottom-3.5 left-5 z-20 flex items-center gap-2 rounded border border-white/10 bg-black/65 px-2.5 py-1 font-mono text-[10px] tracking-wider text-cyan-300/90 backdrop-blur-sm">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
        {label}
      </div>
    </motion.div>
  );
}