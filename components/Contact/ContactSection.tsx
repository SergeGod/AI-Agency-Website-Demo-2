'use client';

import { useState, useRef, useCallback } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import MagneticButton from '@/components/ui/MagneticButton';

const services = [
  'AI Platform Development',
  'ML Model Integration',
  'Web App & SaaS',
  'Data Pipeline',
  'LLM Fine-tuning',
  'Other',
];

interface FormState {
  name: string;
  email: string;
  company: string;
  service: string;
  message: string;
}

function AnimatedInput({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  required,
}: {
  label: string;
  name: keyof FormState;
  type?: string;
  value: string;
  onChange: (name: keyof FormState, val: string) => void;
  placeholder?: string;
  required?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const hasValue = value.length > 0;

  return (
    <div className="relative">
      <label
        className={`
          absolute left-4 transition-all duration-300 pointer-events-none z-10
          ${focused || hasValue
            ? 'top-2 text-[10px] text-blue-400 tracking-widest uppercase'
            : 'top-1/2 -translate-y-1/2 text-sm text-white/30'}
        `}
      >
        {label}
        {required && <span className="text-blue-400 ml-0.5">*</span>}
      </label>

      <input
        type={type}
        name={name}
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={focused ? placeholder : ''}
        required={required}
        className="
          w-full pt-6 pb-3 px-4 rounded-xl text-sm text-white
          bg-white/[0.04] border border-white/[0.08]
          transition-all duration-300 outline-none
          focus:bg-blue-950/30 focus:border-blue-500/50
          focus:shadow-[0_0_0_1px_rgba(0,102,255,0.2),0_0_25px_rgba(0,102,255,0.08)]
          placeholder:text-white/20
        "
      />
    </div>
  );
}

function AnimatedTextarea({
  label,
  name,
  value,
  onChange,
  placeholder,
  required,
}: {
  label: string;
  name: keyof FormState;
  value: string;
  onChange: (name: keyof FormState, val: string) => void;
  placeholder?: string;
  required?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const hasValue = value.length > 0;

  return (
    <div className="relative">
      <label
        className={`
          absolute left-4 transition-all duration-300 pointer-events-none z-10
          ${focused || hasValue
            ? 'top-2 text-[10px] text-blue-400 tracking-widest uppercase'
            : 'top-4 text-sm text-white/30'}
        `}
      >
        {label}
        {required && <span className="text-blue-400 ml-0.5">*</span>}
      </label>

      <textarea
        name={name}
        value={value}
        onChange={(e) => onChange(name, e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder={focused ? placeholder : ''}
        required={required}
        rows={5}
        className="
          w-full pt-7 pb-4 px-4 rounded-xl text-sm text-white resize-none
          bg-white/[0.04] border border-white/[0.08]
          transition-all duration-300 outline-none
          focus:bg-blue-950/30 focus:border-blue-500/50
          focus:shadow-[0_0_0_1px_rgba(0,102,255,0.2),0_0_25px_rgba(0,102,255,0.08)]
          placeholder:text-white/20
        "
      />
    </div>
  );
}

export default function ContactSection() {
  const titleRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true, margin: '-80px' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
  });

  const handleChange = useCallback((name: keyof FormState, val: string) => {
    setForm((prev) => ({ ...prev, [name]: val }));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate network request
    await new Promise((resolve) => setTimeout(resolve, 1800));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative py-32 bg-dark-900 overflow-hidden">
      {/* Background geometry */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -bottom-60 -left-40 w-[700px] h-[700px] rounded-full bg-blue-900/[0.07] blur-3xl" />
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full bg-violet-900/[0.07] blur-3xl" />
        {/* Grid lines */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Left — info */}
          <div ref={titleRef}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={titleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="w-8 h-px bg-blue-500/60" />
              <span className="text-xs font-medium tracking-[0.25em] uppercase text-blue-500/80">
                Let's Build Together
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              animate={titleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="text-4xl md:text-6xl font-black tracking-tight leading-[1.05] text-white mb-6"
            >
              Start your
              <br />
              <span className="gradient-text">AI project</span>
              <br />
              today.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={titleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-sm text-white/35 leading-relaxed mb-12 max-w-sm"
            >
              Tell us about your vision. We'll scope the project, propose a solution, and move fast.
              Most engagements kick off within 5 business days.
            </motion.p>

            {/* Contact details */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={titleInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col gap-5"
            >
              {[
                {
                  icon: (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                    </svg>
                  ),
                  label: 'hello@neuralaxis.ai',
                },
                {
                  icon: (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                  ),
                  label: 'San Francisco, CA · Remote Worldwide',
                },
                {
                  icon: (
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  ),
                  label: 'Response within 24 hours',
                },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-sm text-white/40">
                  <span className="text-blue-400/80">{item.icon}</span>
                  {item.label}
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={titleInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="h-full flex flex-col items-center justify-center text-center py-24 rounded-3xl glass"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
                    className="w-20 h-20 rounded-full bg-blue-500/15 flex items-center justify-center mb-6"
                  >
                    <svg className="w-9 h-9 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white mb-3">Message Received</h3>
                  <p className="text-sm text-white/40 max-w-xs">
                    We'll review your project brief and get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col gap-4 p-8 rounded-3xl glass"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <AnimatedInput
                      label="Your Name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Alex Johnson"
                      required
                    />
                    <AnimatedInput
                      label="Work Email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="alex@company.com"
                      required
                    />
                  </div>

                  <AnimatedInput
                    label="Company / Project"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Acme Corp"
                  />

                  {/* Service selector */}
                  <div>
                    <p className="text-xs font-medium tracking-widest uppercase text-white/30 mb-3">
                      Service Needed
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {services.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => handleChange('service', s)}
                          className={`
                            px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200
                            ${form.service === s
                              ? 'bg-blue-600/30 text-blue-300 border border-blue-500/40'
                              : 'bg-white/[0.04] text-white/35 border border-white/[0.08] hover:bg-white/[0.07] hover:text-white/60'
                            }
                          `}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <AnimatedTextarea
                    label="Tell us about your project"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Describe your goals, timeline, and any technical context..."
                    required
                  />

                  <MagneticButton
                    type="submit"
                    disabled={loading}
                    variant="primary"
                    className="w-full py-4 mt-2 font-semibold"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Project Brief
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5" />
                        </svg>
                      </>
                    )}
                  </MagneticButton>

                  <p className="text-center text-xs text-white/20">
                    No spam. No pushy sales. Just a real conversation.
                  </p>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-28 pt-8 border-t border-white/[0.05] flex flex-col md:flex-row items-center justify-between gap-4"
        >
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center">
              <svg viewBox="0 0 24 24" fill="none" className="w-3 h-3">
                <path d="M12 2L3 7v10l9 5 9-5V7L12 2z" stroke="white" strokeWidth="1.5" />
                <circle cx="12" cy="12" r="2" fill="white" />
              </svg>
            </div>
            <span className="text-sm font-semibold text-white/50">NeuralAxis</span>
          </div>

          <p className="text-xs text-white/20">
            © {new Date().getFullYear()} NeuralAxis AI Agency. All rights reserved.
          </p>

          <div className="flex items-center gap-6">
            {['Privacy', 'Terms', 'Careers'].map((link) => (
              <a key={link} href="#" className="text-xs text-white/25 hover:text-white/60 transition-colors">
                {link}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
