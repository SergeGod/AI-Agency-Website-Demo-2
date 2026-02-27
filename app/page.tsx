'use client';

import { useEffect } from 'react';
import Navbar from '@/components/Navigation/Navbar';
import HeroSection from '@/components/Hero/HeroSection';
import ProjectsSection from '@/components/Projects/ProjectsSection';
import ReviewsSection from '@/components/Reviews/ReviewsSection';
import ContactSection from '@/components/Contact/ContactSection';
import useLenis from '@/hooks/useLenis';

export default function Home() {
  useLenis();

  return (
    <main className="relative bg-dark-900 overflow-hidden">
      <Navbar />
      <HeroSection />
      <ProjectsSection />
      <ReviewsSection />
      <ContactSection />
    </main>
  );
}
