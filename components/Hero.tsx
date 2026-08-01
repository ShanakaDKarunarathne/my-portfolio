'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Linkedin, Mail, Youtube, Instagram, Facebook, Music2 } from 'lucide-react';
import { socialLinks } from '@/data/socials';

const roles = ['Video Editor', 'Videographer', 'Creative Visual Storyteller'];

const socials = [
  { icon: Linkedin, href: socialLinks.linkedin, label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:shanakad429@gmail.com', label: 'Email' },
  { icon: Youtube, href: socialLinks.youtube, label: 'YouTube' },
  { icon: Instagram, href: socialLinks.instagram, label: 'Instagram' },
  { icon: Facebook, href: socialLinks.facebook, label: 'Facebook' },
  { icon: Music2, href: socialLinks.tiktok, label: 'TikTok' },
];

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center hero-bg overflow-hidden">
      <div className="absolute inset-0 hero-lines" />
      <div className="absolute -top-32 right-[-10%] w-[520px] h-[520px] rounded-full bg-gold/10 blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pt-28 pb-20 w-full grid lg:grid-cols-[1.3fr_.9fr] gap-14 items-center">
        <div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="eyebrow flex items-center gap-3"
          >
            <span className="goldline" />
            Hello, I&apos;m
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-5 font-extrabold leading-[0.98] text-[13vw] sm:text-6xl md:text-7xl xl:text-[5.5rem]"
          >
            SHANAKA
            <br />
            <span className="text-gold-grad">KARUNARATHNA</span>
          </motion.h1>

          <div className="mt-6 h-9 text-xl md:text-2xl font-medium text-gray-200 relative" aria-live="polite">
            {roles.map((role, i) => (
              <motion.span
                key={role}
                className="absolute left-0"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: [0, 1, 1, 0], y: [14, 0, 0, -14] }}
                transition={{
                  duration: 6,
                  times: [0, 0.1, 0.45, 0.55],
                  repeat: Infinity,
                  delay: i * 2,
                }}
              >
                {role}
              </motion.span>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-8 max-w-xl text-gray-400 text-base md:text-lg leading-relaxed"
          >
            I transform ideas, moments, and stories into powerful visual experiences through professional
            video editing and cinematic videography.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#portfolio"
              className="px-7 py-3.5 rounded-full bg-gold text-black font-semibold text-sm tracking-wide hover:shadow-[0_0_35px_rgba(245,183,0,0.5)] transition-shadow duration-300"
            >
              View My Work
            </a>
            <a
              href="#contact"
              className="px-7 py-3.5 rounded-full border border-white/25 text-white font-semibold text-sm tracking-wide hover:border-gold hover:text-gold transition-colors duration-300"
            >
              Hire Me
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.55 }}
            className="mt-12 flex items-center gap-5"
          >
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="social-ic">
                <s.icon size={18} />
              </a>
            ))}
          </motion.div>
        </div>

        {/* portrait frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute -inset-3 rounded-[2rem] border border-gold/30" />
          <div className="absolute -top-6 -left-6 w-16 h-16 border-t-2 border-l-2 border-gold rounded-tl-2xl" />
          <div className="absolute -bottom-6 -right-6 w-16 h-16 border-b-2 border-r-2 border-gold rounded-br-2xl" />
          <div className="relative rounded-[1.75rem] overflow-hidden aspect-[4/5] glass glow-border">
            <Image
              src="/profile.jpeg"
              alt="Shanaka Karunarathna"
              fill
              priority
              sizes="(min-width: 1024px) 384px, 90vw"
              className="object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black to-transparent" />
          </div>
          <div className="absolute -bottom-5 left-1/2 -translate-x-1/2 glass rounded-full px-5 py-2 text-xs tracking-widest text-gold whitespace-nowrap">
            REEL 2026 · SRI LANKA
          </div>
        </motion.div>
      </div>

      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-xs tracking-[0.3em] text-gray-400"
        aria-label="Scroll down"
      >
        SCROLL
        <span className="w-[1px] h-8 bg-gold/60 relative overflow-hidden">
          <motion.span
            className="absolute top-0 left-0 w-full h-2 bg-gold"
            animate={{ y: [0, 28, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          />
        </span>
      </a>
    </section>
  );
}
