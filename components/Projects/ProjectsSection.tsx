'use client';

import { useRef, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const projects = [
  {
    id: '01',
    title: 'Orion Intelligence Platform',
    category: 'AI SaaS · Data Analytics',
    description:
      'End-to-end ML inference platform with real-time data pipelines, vector search, and an LLM-powered natural-language query layer — serving 2M+ requests daily.',
    tags: ['Next.js', 'PyTorch', 'Pinecone', 'Kafka'],
    metric: '2M+ daily requests',
    color: '#0066ff',
  },
  {
    id: '02',
    title: 'Synthex Creative Studio',
    category: 'Generative AI · Creative Tools',
    description:
      'Browser-based generative design suite using Stable Diffusion & ControlNet fine-tuned on brand guidelines, enabling teams to produce on-brand visuals 10× faster.',
    tags: ['React', 'WebGL', 'Stable Diffusion', 'WebSockets'],
    metric: '10× faster production',
    color: '#8800ff',
  },
  {
    id: '03',
    title: 'NovaPulse E-commerce AI',
    category: 'E-commerce · Personalization',
    description:
      'Hyper-personalization engine with AI-driven recommendations, dynamic pricing, and autonomous A/B testing that increased revenue by 340% in 6 months.',
    tags: ['Node.js', 'TensorFlow', 'Redis', 'GraphQL'],
    metric: '+340% revenue in 6 mo.',
    color: '#00ccff',
  },
  {
    id: '04',
    title: 'Meridian FinTech Dashboard',
    category: 'FinTech · Risk Intelligence',
    description:
      'Autonomous risk-scoring dashboard with explainable AI, real-time fraud detection, and regulatory compliance automation built for a Series-B fintech.',
    tags: ['TypeScript', 'Python', 'PostgreSQL', 'Three.js'],
    metric: '99.98% fraud detection',
    color: '#6644ff',
  },
];

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{
        duration: 0.8,
        delay: index * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative flex-shrink-0 w-[340px] md:w-[400px] h-[520px] rounded-3xl overflow-hidden cursor-pointer"
    >
      {/* Glass background */}
      <div className="absolute inset-0 glass rounded-3xl transition-all duration-500 group-hover:bg-white/[0.05]" />

      {/* Glow border on hover */}
      <div
        className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          boxShadow: `inset 0 0 0 1px ${project.color}44, 0 0 40px ${project.color}18`,
        }}
      />

      {/* Top accent line */}
      <div
        className="absolute top-0 left-8 right-8 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }}
      />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col p-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold"
            style={{ background: `${project.color}18`, color: project.color }}
          >
            {project.id}
          </div>
          <motion.div
            className="w-8 h-8 rounded-full flex items-center justify-center border border-white/10 group-hover:border-white/30 transition-colors"
            whileHover={{ scale: 1.1, rotate: 45 }}
          >
            <svg className="w-3.5 h-3.5 text-white/40 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </motion.div>
        </div>

        {/* Category */}
        <p
          className="text-xs font-medium tracking-wider uppercase mb-3"
          style={{ color: project.color }}
        >
          {project.category}
        </p>

        {/* Title */}
        <h3 className="text-2xl font-bold text-white leading-tight mb-4 group-hover:text-white transition-colors">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-sm text-white/40 leading-relaxed flex-1">
          {project.description}
        </p>

        {/* Metric highlight */}
        <div
          className="my-6 px-4 py-3 rounded-xl text-sm font-semibold"
          style={{ background: `${project.color}12`, color: project.color }}
        >
          {project.metric}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-xs font-medium text-white/30 bg-white/[0.04] border border-white/[0.06]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true, margin: '-100px' });

  useEffect(() => {
    if (!trackRef.current || !sectionRef.current) return;
    gsap.registerPlugin(ScrollTrigger);

    const isMobile = window.innerWidth < 768;
    if (isMobile) return;

    const track  = trackRef.current;
    const totalW = track.scrollWidth - track.offsetWidth;

    const ctx = gsap.context(() => {
      gsap.to(track, {
        x: -totalW,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start:   'top top',
          end:     `+=${totalW + 200}`,
          scrub:   1.2,
          pin:     true,
          anticipatePin: 1,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section id="projects" ref={sectionRef} className="relative bg-dark-900 overflow-hidden">
      {/* Section header */}
      <div ref={titleRef} className="relative z-10 pt-28 pb-16 px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={titleInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="w-8 h-px bg-blue-500/60" />
          <span className="text-xs font-medium tracking-[0.25em] uppercase text-blue-500/80">
            Selected Work
          </span>
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl md:text-6xl font-black tracking-tight leading-[1.0] text-white"
          >
            AI systems that
            <br />
            <span className="gradient-text">redefine industries</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-sm text-white/35 max-w-xs leading-relaxed md:text-right"
          >
            Every project is engineered from first principles — no templates, no shortcuts.
          </motion.p>
        </div>
      </div>

      {/* Horizontal scroll track */}
      <div
        ref={trackRef}
        className="flex gap-6 pl-6 md:pl-[max(24px,calc((100vw-1280px)/2+24px))] pr-20 pb-28 will-change-transform"
        style={{ width: 'max-content' }}
      >
        {projects.map((project, i) => (
          <ProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>

      {/* Ambient glow blobs */}
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full bg-blue-600/[0.04] blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full bg-violet-600/[0.04] blur-3xl pointer-events-none" />
    </section>
  );
}
