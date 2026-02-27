'use client';

import { useRef } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

const testimonials = [
  {
    name: 'Aria Chen',
    role: 'CTO, Orion Technologies',
    avatar: 'AC',
    color: '#0066ff',
    rating: 5,
    quote:
      'NeuralAxis built our entire inference infrastructure from scratch in 8 weeks. The performance is unreal — 60ms P99 latency on 2M daily requests. I\'ve never seen a team this technically sharp.',
    company: 'Orion Technologies',
    highlight: '60ms P99 latency',
  },
  {
    name: 'Marcus Webb',
    role: 'Founder & CEO, Synthex',
    avatar: 'MW',
    color: '#8800ff',
    rating: 5,
    quote:
      'They didn\'t just build a product — they redesigned our entire creative workflow. The generative AI integration is seamless, and our designers now ship 10× more output. Absolute game-changer.',
    company: 'Synthex Studio',
    highlight: '10× output increase',
  },
  {
    name: 'Sofia Navarro',
    role: 'VP Engineering, NovaPulse',
    avatar: 'SN',
    color: '#00ccff',
    rating: 5,
    quote:
      'The personalization engine they delivered increased our revenue by 340% in six months. Their AI team actually understands business outcomes, not just model metrics. That\'s rare.',
    company: 'NovaPulse Commerce',
    highlight: '+340% revenue',
  },
  {
    name: 'James Ashford',
    role: 'Chief Product Officer, Meridian',
    avatar: 'JA',
    color: '#6644ff',
    rating: 5,
    quote:
      'Production-grade fintech infrastructure with explainable AI, delivered on time and on budget. Our fraud detection accuracy is 99.98%. NeuralAxis is the only agency I trust with mission-critical systems.',
    company: 'Meridian Financial',
    highlight: '99.98% accuracy',
  },
  {
    name: 'Elena Park',
    role: 'Director of AI, DataStream',
    avatar: 'EP',
    color: '#0099ff',
    rating: 5,
    quote:
      'Working with NeuralAxis felt like having a world-class AI research team embedded in our company. Their architectural decisions are always 2 steps ahead. Absolutely exceptional.',
    company: 'DataStream Analytics',
    highlight: 'World-class quality',
  },
  {
    name: 'Ravi Krishnan',
    role: 'Co-founder, QuantumEdge',
    avatar: 'RK',
    color: '#aa44ff',
    rating: 5,
    quote:
      'From the first meeting, they understood our product vision better than we did. They challenged our assumptions, proposed smarter solutions, and delivered something far beyond our expectations.',
    company: 'QuantumEdge AI',
    highlight: 'Beyond expectations',
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: rating }).map((_, i) => (
        <svg key={i} className="w-3.5 h-3.5 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({
  testimonial,
  index,
}: {
  testimonial: typeof testimonials[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  const isEven = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.9,
        delay: (index % 3) * 0.12,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative rounded-2xl p-6 glass hover:bg-white/[0.05] transition-all duration-500 cursor-default"
    >
      {/* Glow on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ boxShadow: `inset 0 0 0 1px ${testimonial.color}28, 0 20px 60px ${testimonial.color}0a` }}
      />

      {/* Top accent */}
      <div
        className="absolute top-0 left-6 right-6 h-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `linear-gradient(90deg, transparent, ${testimonial.color}60, transparent)` }}
      />

      <div className="relative z-10">
        {/* Stars */}
        <div className="mb-4">
          <StarRating rating={testimonial.rating} />
        </div>

        {/* Quote */}
        <blockquote className="text-sm text-white/60 leading-relaxed mb-6">
          &ldquo;{testimonial.quote}&rdquo;
        </blockquote>

        {/* Highlight metric */}
        <div
          className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-5"
          style={{ background: `${testimonial.color}14`, color: testimonial.color }}
        >
          {testimonial.highlight}
        </div>

        {/* Author */}
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
            style={{ background: `${testimonial.color}20`, color: testimonial.color }}
          >
            {testimonial.avatar}
          </div>
          <div>
            <div className="text-sm font-semibold text-white/90">{testimonial.name}</div>
            <div className="text-xs text-white/35">{testimonial.role}</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function ReviewsSection() {
  const titleRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true, margin: '-80px' });

  const col1 = testimonials.filter((_, i) => i % 3 === 0);
  const col2 = testimonials.filter((_, i) => i % 3 === 1);
  const col3 = testimonials.filter((_, i) => i % 3 === 2);

  return (
    <section id="reviews" className="relative py-32 bg-dark-900 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-blue-900/[0.06] blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full bg-violet-900/[0.06] blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section header */}
        <div ref={titleRef} className="max-w-xl mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="flex items-center gap-3 mb-6"
          >
            <span className="w-8 h-px bg-violet-500/60" />
            <span className="text-xs font-medium tracking-[0.25em] uppercase text-violet-500/80">
              Client Voices
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl md:text-6xl font-black tracking-tight leading-[1.05] text-white"
          >
            Trusted by
            <br />
            <span className="gradient-text">builders & founders</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={titleInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-5 text-sm text-white/35 leading-relaxed"
          >
            Don't take our word for it. Here's what the people building the future have to say.
          </motion.p>
        </div>

        {/* Masonry testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          <div className="flex flex-col gap-5">
            {col1.map((t, i) => (
              <TestimonialCard key={t.name} testimonial={t} index={i * 3} />
            ))}
          </div>
          <div className="flex flex-col gap-5 md:mt-12">
            {col2.map((t, i) => (
              <TestimonialCard key={t.name} testimonial={t} index={i * 3 + 1} />
            ))}
          </div>
          <div className="flex flex-col gap-5 lg:mt-6">
            {col3.map((t, i) => (
              <TestimonialCard key={t.name} testimonial={t} index={i * 3 + 2} />
            ))}
          </div>
        </div>

        {/* Trust bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-20 pt-16 border-t border-white/[0.05] grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { n: '50+', l: 'Projects Delivered' },
            { n: '100%', l: 'On-Time Delivery' },
            { n: '$200M+', l: 'Client Revenue Generated' },
            { n: '4.9/5', l: 'Average Rating' },
          ].map((s) => (
            <div key={s.l} className="text-center">
              <div className="text-3xl font-black gradient-text mb-1">{s.n}</div>
              <div className="text-xs text-white/30">{s.l}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
