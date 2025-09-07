"use client";
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { GradientText, Button } from './ui/aceternity';

gsap.registerPlugin(ScrollTrigger);

/**
 * Hero Section
 * ------------------------------------------------------------
 * Animated marketing hero introducing the cloning/remix value prop.
 * Uses GSAP for staggered entrance of badge, heading, copy & CTA buttons.
 */
const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!heroRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from('[data-hero-fade]', {
        opacity: 0,
        y: 40,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.15,
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={heroRef} className="relative mx-auto flex max-w-7xl flex-col items-center px-4 pt-32 pb-24 text-center md:px-8 md:pt-40">
      {/* Decorative radial gradients scoped to hero */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-[-10%] left-1/2 h-[600px] w-[600px] -translate-x-1/2 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="absolute bottom-[-10%] right-1/2 h-[500px] w-[500px] translate-x-1/2 rounded-full bg-indigo-500/20 blur-3xl" />
      </div>
      <span data-hero-fade className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-medium tracking-wide backdrop-blur-md">
        <span className="h-2 w-2 animate-pulse rounded-full bg-gradient-to-r from-indigo-400 to-fuchsia-400" />
        New: <strong className="font-semibold">Clone & Remix</strong>
      </span>
      <h1 data-hero-fade className="mx-auto max-w-5xl text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
        Turn any public website URL
        <br /> into your own editable <GradientText>remix</GradientText>
      </h1>
      <p data-hero-fade className="mx-auto mt-6 max-w-3xl text-balance text-lg leading-relaxed text-neutral-300">
        Paste a link. We ingest the layout, assets and styles, then generate a clean, componentized workspace you can edit, animate and ship. Skip the blank canvas. Start from something real and evolve it fast.
      </p>
      <div data-hero-fade className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
        <Button href="#get-started" variant="primary" size="lg">Try a URL</Button>
        <Button href="#learn-more" variant="glass" size="lg">How it Works</Button>
      </div>
    </section>
  );
};

export default Hero;
