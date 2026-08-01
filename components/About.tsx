'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Download, Film } from 'lucide-react';
import Reveal from './Reveal';

const infoCards = [
  { label: 'Role', value: 'Video Editor & Videographer' },
  { label: 'Experience', value: 'Professional & Freelance' },
  { label: 'Location', value: 'Sri Lanka' },
  { label: 'Availability', value: 'Open for Freelance', gold: true },
];

export default function About() {
  return (
    <section id="about" className="relative py-28 md:py-36 bg-ink">
      <div className="max-w-7xl mx-auto px-6 md:px-10 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <Reveal className="relative mx-auto w-full max-w-md">
          <div className="absolute -inset-4 border border-gold/25 rounded-[2rem] rotate-2" />
          <div className="relative rounded-[1.75rem] overflow-hidden aspect-[4/5] bg-gradient-to-br from-panel to-black glow-border">
            <Image
              src="/pro1.jpeg"
              alt="Shanaka Karunarathna"
              fill
              priority
              sizes="(min-width: 1024px) 384px, 90vw"
              className="object-cover object-top"
            />
          </div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute left-3 top-3 sm:-left-8 sm:top-10 glass rounded-2xl px-4 py-3 flex items-center gap-2 shadow-xl"
          >
            <Film size={16} color="#F5B700" />
            <span className="text-xs text-gray-300">Editing Timeline</span>
          </motion.div>
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
            className="absolute right-3 bottom-3 sm:-right-6 sm:bottom-16 glass rounded-2xl px-4 py-3 flex items-center gap-2 shadow-xl"
          >
            <span className="text-xs text-gray-300">🎬 Film Strip</span>
          </motion.div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="eyebrow flex items-center gap-3">
            <span className="goldline" />
            About Me
          </p>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold">Crafting Stories Frame by Frame</h2>
          <p className="mt-6 text-gray-400 leading-relaxed">
            I am a passionate Video Editor and Videographer with professional experience in creating
            engaging visual content for organizations, brands, social media platforms, and individual
            clients. I combine creativity, technical editing skills, storytelling, and attention to
            detail to produce memorable and meaningful video content.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {infoCards.map((c) => (
              <div key={c.label} className="glass rounded-xl p-4">
                <p className="text-xs text-gray-500 uppercase tracking-widest">{c.label}</p>
                <p className={`mt-1 text-sm font-medium ${c.gold ? 'text-gold' : ''}`}>{c.value}</p>
              </div>
            ))}
          </div>

          <a
            href="/Shanaka's%20CV%20(1).pdf"
            download
            className="mt-9 inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gold text-black font-semibold text-sm hover:shadow-[0_0_35px_rgba(245,183,0,0.5)] transition-shadow duration-300"
          >
            Download CV
            <Download size={16} />
          </a>
        </Reveal>
      </div>
    </section>
  );
}
