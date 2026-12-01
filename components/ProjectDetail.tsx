import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Github,
  Layers,
  X,
} from 'lucide-react';
import { Project } from '../types';

interface ProjectDetailProps {
  project: Project;
  index: number;
  totalProjects: number;
  onClose: () => void;
  onSelectProject: (newIndex: number) => void;
}

const ProjectDetail: React.FC<ProjectDetailProps> = ({
  project,
  index,
  totalProjects,
  onClose,
  onSelectProject,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  // Reset scroll position when switching projects
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [project]);

  // Lock body scroll and listen for Escape key
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  const { scrollYProgress } = useScroll({ container: scrollRef });
  const { scrollYProgress: heroScroll } = useScroll({
    container: scrollRef,
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const mediaY = useTransform(heroScroll, [0, 1], ['0%', '8%']);
  const watermarkY = useTransform(scrollYProgress, [0, 1], ['-5%', '22%']);

  const prevIndex = (index - 1 + totalProjects) % totalProjects;
  const nextIndex = (index + 1) % totalProjects;

  return (
    <motion.div
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} details`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="fixed inset-0 z-[100] bg-brand-charcoal/45 backdrop-blur-sm flex items-center justify-center p-2.5 sm:p-5 md:p-8"
      onClick={onClose}
    >
      {/* Expanding Curvy Section Container */}
      <motion.div
        ref={scrollRef}
        data-lenis-prevent
        onClick={(e) => e.stopPropagation()}
        initial={{
          opacity: 0,
          y: 44,
          scale: 0.95,
          clipPath: 'inset(6% 4% 6% 4% round 32px)',
        }}
        animate={{
          opacity: 1,
          y: 0,
          scale: 1,
          clipPath: 'inset(0% 0% 0% 0% round 28px)',
        }}
        exit={{
          opacity: 0,
          y: 30,
          scale: 0.96,
          clipPath: 'inset(5% 3% 5% 3% round 32px)',
        }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full h-full max-w-[1440px] overflow-y-auto bg-brand-light text-brand-charcoal rounded-[24px] md:rounded-[28px] shadow-2xl border border-brand-charcoal/10 no-scrollbar"
      >
        {/* Top Sticky Blueprint Bar */}
        <div className="sticky top-0 z-40 bg-brand-light/90 backdrop-blur-md border-b border-dashed border-brand-charcoal/15">
          {/* Scroll Progress Indicator */}
          <motion.div
            style={{ scaleX: scrollYProgress }}
            className="absolute bottom-0 left-0 right-0 h-[2px] bg-brand-charcoal origin-left"
          />

          <div className="max-w-[1280px] mx-auto px-6 md:px-12 py-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <span className="font-mono text-xs text-brand-charcoal/40">
                {String(index + 1).padStart(2, '0')}
              </span>
              <span className="text-brand-charcoal/25">/</span>
              <span className="font-sans text-xs font-bold tracking-[0.2em] uppercase truncate">
                {project.title}
              </span>
              <span className="hidden sm:inline-block text-[10px] font-mono uppercase tracking-widest text-brand-charcoal/50 border border-dashed border-brand-charcoal/20 px-3 py-0.5 rounded-full">
                {project.type}
              </span>
            </div>

            <div className="flex items-center gap-3">
              {project.link2 && (
                <a
                  href={project.link2}
                  target="_blank"
                  rel="noreferrer"
                  className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-sans font-bold uppercase tracking-widest px-4 py-2 rounded-full bg-brand-charcoal text-brand-light hover:bg-brand-charcoal/85 transition-colors"
                >
                  Live Demo <ArrowUpRight size={13} />
                </a>
              )}
              <button
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex items-center gap-2 border border-dashed border-brand-charcoal/25 px-4 py-2 rounded-full text-[11px] font-mono uppercase tracking-widest text-brand-charcoal hover:bg-brand-charcoal hover:text-brand-light transition-colors cursor-pointer"
              >
                <span className="hidden sm:inline">Close</span>
                <X size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* Parallax Watermark Index */}
        <motion.div
          style={{ y: watermarkY }}
          className="pointer-events-none select-none fixed right-6 md:right-16 top-24 z-0 opacity-[0.035]"
        >
          <span className="font-sans text-[14rem] md:text-[24rem] font-black leading-none tracking-tighter">
            {String(index + 1).padStart(2, '0')}
          </span>
        </motion.div>

        {/* Main Content */}
        <div className="relative z-10 max-w-[1280px] mx-auto px-6 md:px-12 pt-10 pb-24">
          {/* ── Top Full-Frame Video Showcase with Parallax ── */}
          <div ref={heroRef} className="relative mb-14 md:mb-20">
            <motion.div
              style={{ y: mediaY }}
              className="relative p-2 md:p-3 border border-dashed border-brand-charcoal/20 bg-brand-charcoal/[0.015] rounded-[22px] md:rounded-[28px] will-change-transform"
            >
              {/* Crosshair Markers */}
              <span className="hidden sm:inline-block absolute top-2 left-2 text-brand-charcoal/35 font-mono text-xs select-none pointer-events-none z-20">+</span>
              <span className="hidden sm:inline-block absolute top-2 right-2 text-brand-charcoal/35 font-mono text-xs select-none pointer-events-none z-20">+</span>
              <span className="hidden sm:inline-block absolute bottom-2 left-2 text-brand-charcoal/35 font-mono text-xs select-none pointer-events-none z-20">+</span>
              <span className="hidden sm:inline-block absolute bottom-2 right-2 text-brand-charcoal/35 font-mono text-xs select-none pointer-events-none z-20">+</span>

              <div className="w-full overflow-hidden relative border border-dashed border-brand-charcoal/15 bg-brand-charcoal/[0.03] rounded-[16px] md:rounded-[20px]">
                {project.video ? (
                  <video
                    src={project.video}
                    autoPlay
                    loop
                    muted
                    playsInline
                    controls
                    className="w-full h-auto block"
                  />
                ) : (
                  <div className="w-full py-24 flex items-center justify-center font-playfair italic text-brand-charcoal/25 text-2xl">
                    No Video Available
                  </div>
                )}
              </div>
            </motion.div>
          </div>

          {/* ── Title & Action Links ── */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 mb-12 border-b border-dashed border-brand-charcoal/20"
          >
            <div>
              <span className="inline-block text-[11px] font-mono uppercase tracking-[0.25em] text-brand-charcoal/50 mb-3">
                Case Study {String(index + 1).padStart(2, '0')} — {project.type}
              </span>
              <h2 className="font-sans text-4xl sm:text-6xl md:text-7xl font-black uppercase tracking-tighter leading-none text-brand-charcoal">
                {project.title}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              {project.link2 && (
                <a
                  href={project.link2}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-3 bg-brand-charcoal text-brand-light px-6 py-3.5 rounded-full text-xs font-sans font-bold uppercase tracking-widest hover:bg-brand-charcoal/85 transition-all"
                >
                  <span>Visit Live Site</span>
                  <ArrowUpRight
                    size={15}
                    className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                  />
                </a>
              )}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex items-center gap-3 border border-dashed border-brand-charcoal/30 px-6 py-3.5 rounded-full text-xs font-sans font-bold uppercase tracking-widest text-brand-charcoal hover:border-brand-charcoal hover:bg-brand-charcoal/[0.04] transition-all"
                >
                  <Github size={15} />
                  <span>Source Code</span>
                  <ArrowUpRight
                    size={14}
                    className="text-brand-charcoal/40 group-hover:text-brand-charcoal group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
                  />
                </a>
              )}
            </div>
          </motion.div>

          {/* ── Problem Statement & Description Grid ── */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-16">
            {/* Problem Statement */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 relative border border-dashed border-brand-charcoal/20 bg-brand-charcoal/[0.02] p-7 md:p-9 rounded-2xl md:rounded-3xl"
            >
              <span className="block text-[10px] font-mono uppercase tracking-[0.25em] text-brand-charcoal/50 mb-4">
                01 — Problem Statement
              </span>
              <p className="font-sans text-base md:text-lg leading-relaxed text-brand-charcoal font-medium">
                {project.problemStatement}
              </p>
            </motion.div>

            {/* Description & Key Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col justify-between gap-8 p-2 md:p-4"
            >
              <div>
                <span className="block text-[10px] font-mono uppercase tracking-[0.25em] text-brand-charcoal/50 mb-4">
                  02 — Solution & Architecture
                </span>
                <p className="font-serif text-base md:text-[17px] leading-relaxed text-brand-charcoal/80">
                  {project.description}
                </p>
              </div>

              {project.highlights && project.highlights.length > 0 && (
                <div className="border-t border-dashed border-brand-charcoal/15 pt-6">
                  <span className="block text-[10px] font-mono uppercase tracking-[0.25em] text-brand-charcoal/45 mb-4">
                    Key Highlights
                  </span>
                  <ul className="space-y-3">
                    {project.highlights.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-sm md:text-[15px] font-sans text-brand-charcoal/80"
                      >
                        <span className="font-mono text-xs text-brand-charcoal/40 mt-0.5">
                          0{i + 1}.
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </motion.div>
          </div>

          {/* ── Technologies Used ── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-b border-dashed border-brand-charcoal/20 py-10 mb-14"
          >
            <div className="flex items-center gap-2.5 text-[10px] font-mono uppercase tracking-[0.25em] text-brand-charcoal/50 mb-6">
              <Layers size={13} />
              <span>03 — Technologies Used</span>
            </div>
            <div className="flex flex-wrap gap-3">
              {project.technologies.map((tech, i) => (
                <motion.span
                  key={i}
                  whileHover={{ y: -2 }}
                  className="font-mono text-xs tracking-wider uppercase text-brand-charcoal border border-dashed border-brand-charcoal/25 bg-brand-charcoal/[0.02] px-4 py-2 rounded-full hover:border-brand-charcoal hover:bg-brand-charcoal hover:text-brand-light transition-colors cursor-default"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* ── Project Navigation Footer ── */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={() => onSelectProject(prevIndex)}
              className="group inline-flex items-center gap-3 border border-dashed border-brand-charcoal/25 px-5 py-3 rounded-full text-xs font-mono uppercase tracking-widest text-brand-charcoal/70 hover:text-brand-charcoal hover:border-brand-charcoal transition-all cursor-pointer"
            >
              <ArrowLeft
                size={14}
                className="group-hover:-translate-x-1 transition-transform"
              />
              Previous Project
            </button>

            <button
              onClick={onClose}
              className="text-xs font-mono uppercase tracking-widest text-brand-charcoal/50 hover:text-brand-charcoal underline underline-offset-4 cursor-pointer"
            >
              Back to Selected Works
            </button>

            <button
              onClick={() => onSelectProject(nextIndex)}
              className="group inline-flex items-center gap-3 border border-dashed border-brand-charcoal/25 px-5 py-3 rounded-full text-xs font-mono uppercase tracking-widest text-brand-charcoal/70 hover:text-brand-charcoal hover:border-brand-charcoal transition-all cursor-pointer"
            >
              Next Project
              <ArrowRight
                size={14}
                className="group-hover:translate-x-1 transition-transform"
              />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectDetail;
