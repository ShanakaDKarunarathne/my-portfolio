'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play } from 'lucide-react';
import Image from 'next/image';
import { projects, filters, Project } from '@/data/projects';
import Reveal from './Reveal';
import ProjectModal from './ProjectModal';

export default function Portfolio() {
  const [active, setActive] = useState('all');
  const [selected, setSelected] = useState<Project | null>(null);

  const visible = projects.filter((p) => active === 'all' || p.cat === active);

  return (
    <section id="portfolio" className="relative py-28 md:py-36 bg-ink">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <Reveal className="text-center max-w-2xl mx-auto">
          <p className="eyebrow justify-center flex items-center gap-3">
            <span className="goldline" />
            Portfolio
            <span className="goldline rotate-180" />
          </p>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold">Selected Projects</h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 flex flex-wrap justify-center gap-3">
          {filters.map((f) => (
            <button
              key={f.key}
              onClick={() => setActive(f.key)}
              className={`filter-btn ${active === f.key ? 'active' : ''}`}
            >
              {f.label}
            </button>
          ))}
        </Reveal>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {visible.map((p, i) => (
              <motion.div
                key={p.title}
                layout
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.06 }}
                onClick={() => setSelected(p)}
                className="thumb-wrap glass rounded-2xl overflow-hidden card-hover glow-border cursor-pointer"
              >
                <div className="relative aspect-video overflow-hidden">
                  {p.image ? (
                    <Image
                      src={p.image}
                      alt={`${p.title} project cover`}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="thumb-zoom object-cover"
                    />
                  ) : (
                    <div className="thumb-zoom absolute inset-0 bg-gradient-to-br from-panel via-black to-panel" />
                  )}
                  <div className="absolute inset-0 bg-black/25" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-90">
                    <span className="play-btn w-14 h-14 rounded-full bg-gold/95 flex items-center justify-center">
                      <Play size={18} fill="black" stroke="none" />
                    </span>
                  </div>
                  <span className="absolute top-3 left-3 text-[10px] uppercase tracking-widest bg-black/60 border border-gold/30 text-gold px-2.5 py-1 rounded-full">
                    {p.catLabel}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm text-gray-400 leading-relaxed">{p.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs text-gold font-medium">
                    View Project →
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        <Reveal className="mt-16 text-center">
          <a
            href="#showreel"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-gold text-gold font-semibold text-sm hover:bg-gold hover:text-black transition-colors duration-300"
          >
            View Full Showreel
          </a>
        </Reveal>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
