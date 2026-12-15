"use client";

import { motion } from "motion/react";
import ProjectVisual from "./ProjectVisual";
import Reveal from "./Reveal";

type ProjectMetric = {
  value: string;
  label: string;
};

type ProjectItem = {
  category: string;
  title: string;
  subtitle: string;
  videoSrc: string;
  posterSrc: string;
  feedLabel: string;
  description: string;
  metrics: ProjectMetric[];
  highlights: string[];
  technologies: string[];
  github: string;
};

const projects: ProjectItem[] = [
  {
    category: "INDUSTRIAL SAFETY & EDGE AI",
    title: "SafeZone AI",
    subtitle: "Real-Time Industrial Worker Safety & Hazard Detection System",
    videoSrc: "/videos/safezone-ai.mp4",
    posterSrc: "/images/worker-safety.jpeg",
    feedLabel: "LIVE_PIPELINE // ONNX + YOLO26N-POSE",
    description:
      "Dual-model industrial vision pipeline pairing a fine-tuned YOLOv8n PPE/hazard detector with YOLO26n-Pose for anatomical keypoint gating, geofencing, and kinematic fall detection.",
    metrics: [
      { value: "97.0%", label: "mAP@50" },
      { value: "3.1 ms", label: "T4 Inference" },
      { value: "-72%", label: "INT8 Size" },
    ],
    highlights: [
      "Trained a 3-class YOLOv8n detector (3.0M params, 2,562 images) to 97.0% mAP@50, 96.5% precision, and 94.6% recall, paired with YOLO26n-Pose for anatomical PPE validation and >55° torso fall detection.",
      "Added real-time image conditioning with Pillow luminance profiling, OpenCV LAB-space CLAHE for low-light frames, and scikit-image Laplacian variance blur gating.",
      "Exported to TensorRT FP16 and dynamic INT8, served via an async FastAPI WebSocket + GStreamer appsink backend with ByteTrack debouncing, SQLite audit logs, and a Dockerized React console.",
    ],
    technologies: [
      "YOLOv8n",
      "YOLO26n-Pose",
      "ONNX Runtime",
      "TensorRT",
      "ByteTrack",
      "OpenCV",
      "scikit-image",
      "FastAPI",
      "React",
      "GStreamer",
      "Docker",
    ],
    github: "https://github.com/zakwanmunawar/safezoneAI",
  },
  {
    category: "AUTONOMOUS AERIAL VISION",
    title: "AeroDrop",
    subtitle: "Vision-Guided Autonomous Aerial Medical Logistics System",
    videoSrc: "/videos/aerodrop.mp4",
    posterSrc: "/images/aerodrop.png",
    feedLabel: "OPTICAL_GUIDANCE // 5-FRAME LOCK",
    description:
      "Autonomous medical payload delivery simulation and optical terminal guidance platform combining CUDA-accelerated YOLO26n inference with a deterministic visual-lock state machine.",
    metrics: [
      { value: "99.5%", label: "mAP@50" },
      { value: "5-Frame", label: "≤60 px Lock" },
      { value: "1,068+", label: "Blackbox Logs" },
    ],
    highlights: [
      "Trained a single-class YOLO26n landing-marker detector and deployed it on ONNX Runtime (CUDA), achieving 99.5% mAP@50, 99.98% precision, and 100% recall at 640×640 input with NMS.",
      "Engineered an optical guidance finite state machine (FSM) and HUD computing Euclidean pixel alignment error across transit, approach, and terminal phases.",
      "Built a Streamlit Ground Control Station featuring a 42-step delivery corridor simulation, offline drone video replay, and a WAL-mode SQLite mission blackbox with CSV audit export.",
    ],
    technologies: [
      "YOLO26n",
      "ONNX Runtime (CUDA)",
      "OpenCV",
      "NumPy",
      "Streamlit",
      "SQLite (WAL)",
    ],
    github: "https://github.com/zakwanmunawar/Aerodrop",
  },
];

export default function ProjectSection() {
  return (
    <section
      id="work"
      className="relative isolate border-t border-white/10 bg-[#08090A] px-5 py-24 sm:px-6 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl">
        <Reveal className="mb-14 max-w-3xl sm:mb-20">
          <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.18em] text-cyan-300 sm:text-xs">
            <span className="h-px w-8 bg-cyan-300/70" />
            SELECTED WORK
            <span className="text-white/30">// 02 PROJECTS</span>
          </div>

          <h2 className="mt-5 text-4xl font-semibold tracking-[-0.055em] text-white sm:text-5xl lg:text-6xl">
            Systems built
            <span className="text-blue-400">.</span>
          </h2>

          <p className="mt-5 max-w-2xl text-sm leading-7 text-white/50 sm:text-base sm:leading-8">
            End-to-end computer vision pipelines engineered for real-time edge
            inference, spatial tracking, and industrial reliability.
          </p>
        </Reveal>

        {/* Two stacked wide split showcases */}
        <div className="space-y-12 lg:space-y-16">
          {projects.map((project, index) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.6,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0c0e12] p-6 transition-colors duration-300 hover:border-blue-400/40 sm:p-8 lg:p-10"
            >
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
                {/* 16:9 Looping Video Preview */}
                <div className="lg:col-span-7">
                  <ProjectVisual
                    videoSrc={project.videoSrc}
                    posterSrc={project.posterSrc}
                    label={project.feedLabel}
                  />
                </div>

                {/* Technical Breakdown & Metrics */}
                <div className="flex flex-col lg:col-span-5">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-[11px] tracking-[0.16em] text-cyan-300/90">
                      {project.category}
                    </span>

                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-white/80 transition hover:border-blue-400/60 hover:bg-blue-500/10 hover:text-white"
                    >
                      GitHub
                      <span aria-hidden="true">↗</span>
                    </a>
                  </div>

                  <h3 className="mt-3 font-mono text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {project.title}
                  </h3>

                  <p className="mt-1 font-mono text-xs text-blue-300/80">
                    {project.subtitle}
                  </p>

                  <p className="mt-4 text-sm leading-6 text-white/60">
                    {project.description}
                  </p>

                  {/* Metrics strip */}
                  <div className="mt-5 grid grid-cols-3 gap-2.5 border-y border-white/10 py-3.5">
                    {project.metrics.map((metric) => (
                      <div key={metric.label}>
                        <div className="font-mono text-base font-bold text-white sm:text-lg">
                          {metric.value}
                        </div>
                        <div className="font-mono text-[10px] tracking-wider text-white/45">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Key engineering bullets */}
                  <ul className="mt-4 space-y-2.5">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-5 text-white/65"
                      >
                        <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech stack pills */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-blue-300/15 bg-blue-400/[0.05] px-2.5 py-1 font-mono text-[10px] text-blue-100/75"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}