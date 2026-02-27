'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import dynamic from 'next/dynamic';
import MagneticButton from '@/components/ui/MagneticButton';

const WebGLScene = dynamic(() => import('./WebGLScene'), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-dark-900" />
  ),
});

const HEADLINE_WORDS = ['Building', 'Intelligent', 'Digital', 'Systems'];

export default function HeroSection() {
  const [sceneReady, setSceneReady] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Guarantee content appears even if WebGL fails or is slow
  useEffect(() => {
    const fallback = setTimeout(() => setSceneReady(true), 2200);
    return () => clearTimeout(fallback);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full h-screen overflow-hidden flex flex-col items-center justify-center"
    >
      {/* WebGL Background */}
      <WebGLScene onLoad={() => setSceneReady(true)} />

      {/* Radial vignette */}
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 50%, transparent 30%, rgba(0,4,8,0.5) 70%, rgba(0,4,8,0.9) 100%)',
        }}
      />

      {/* Top gradient bleed */}
      <div className="absolute top-0 left-0 right-0 h-40 bg-gradient-to-b from-dark-900 to-transparent z-[1] pointer-events-none" />

      {/* Bottom gradient bleed */}
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-dark-900 to-transparent z-[1] pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl mx-auto">

        {/* Pre-tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={sceneReady ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-2 mb-8"
        >
          <span className="flex h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
          <span className="text-xs font-medium tracking-[0.25em] uppercase text-white/40">
            AI-First Digital Agency
          </span>
        </motion.div>

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black leading-[0.95] tracking-[-0.04em] mb-6">
          {HEADLINE_WORDS.map((word, i) => (
            <motion.span
              key={word}
              className="inline-block mr-[0.2em] last:mr-0"
              initial={{ opacity: 0, y: 60, rotateX: -30 }}
              animate={sceneReady ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{
                duration: 0.9,
                delay: 1.7 + i * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              {i === 1 || i === 2 ? (
                <span className="gradient-text">{word}</span>
              ) : (
                <span className="text-white">{word}</span>
              )}
            </motion.span>
          ))}
        </h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={sceneReady ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 2.25, ease: [0.22, 1, 0.36, 1] }}
          className="text-base md:text-lg text-white/40 max-w-lg leading-relaxed mb-12 font-light"
        >
          We design and deploy advanced AI-driven web experiences that redefine what's possible for forward-thinking businesses.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.95 }}
          animate={sceneReady ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 2.5, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <MagneticButton
            variant="primary"
            className="px-8 py-4 text-base font-semibold"
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Start Your AI Project
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </MagneticButton>

          <motion.a
            href="#projects"
            onClick={(e) => handleNavClick(e, '#projects')}
            className="flex items-center gap-2 text-sm text-white/40 hover:text-white/80 transition-colors group"
            whileHover={{ x: 4 }}
          >
            See our work
            <svg className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </motion.a>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={sceneReady ? { opacity: 1 } : {}}
          transition={{ duration: 1, delay: 3.0 }}
          className="flex items-center gap-10 mt-20"
        >
          {[
            { value: '50+', label: 'Projects Shipped' },
            { value: '99%', label: 'Client Satisfaction' },
            { value: '3x', label: 'Avg. Revenue Lift' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-2xl font-bold gradient-text">{stat.value}</div>
              <div className="text-xs text-white/30 mt-0.5">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={sceneReady ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 3.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase text-white/20">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-blue-500/40 to-transparent"
        />
      </motion.div>
    </section>
  );
}
