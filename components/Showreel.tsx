'use client';

import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import Reveal from './Reveal';

export default function Showreel() {
  return (
    <section
      id="showreel"
      className="relative py-28 md:py-36 bg-gradient-to-b from-panel/50 via-ink to-ink overflow-hidden"
    >
      <div className="absolute inset-0 hero-lines opacity-40" />
      <Reveal className="relative max-w-6xl mx-auto px-6 md:px-10 text-center">
        <p className="eyebrow justify-center flex items-center gap-3">
          <span className="goldline" />
          Showreel
          <span className="goldline rotate-180" />
        </p>
        <h2 className="mt-4 text-3xl md:text-4xl font-bold">My Creative Showreel</h2>
        <p className="mt-4 text-gray-400 max-w-xl mx-auto">
          A collection of my favourite video editing, videography, and visual storytelling projects.
        </p>

        <div className="mt-12 relative aspect-video rounded-2xl overflow-hidden glow-border glass">
          <iframe
            src="https://www.youtube.com/embed/JiCFRmdBzw4?rel=0"
            title="Shanaka Karunarathna Creative Showreel"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full"
          />
        </div>
      </Reveal>
    </section>
  );
}
