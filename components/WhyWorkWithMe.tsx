'use client';

import { Sparkles, Award, Clock, HeartHandshake } from 'lucide-react';
import Reveal from './Reveal';

const items = [
  { icon: Sparkles, label: 'Creative Storytelling' },
  { icon: Award, label: 'Professional Quality' },
  { icon: Clock, label: 'On-Time Delivery' },
  { icon: HeartHandshake, label: 'Client-Focused Approach' },
];

export default function WhyWorkWithMe() {
  return (
    <section className="relative py-28 md:py-36 bg-ink">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <Reveal className="text-center max-w-2xl mx-auto">
          <p className="eyebrow justify-center flex items-center gap-3">
            <span className="goldline" />
            The Difference
            <span className="goldline rotate-180" />
          </p>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold">Why Work With Me</h2>
          <p className="mt-4 text-gray-400">
            I focus on understanding each client&apos;s vision and transforming it into engaging visual
            content that communicates clearly and leaves a lasting impression.
          </p>
        </Reveal>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((it, i) => (
            <Reveal key={it.label} delay={i * 0.08}>
              <div className="glass rounded-2xl p-7 text-center card-hover glow-border h-full">
                <div className="w-12 h-12 mx-auto rounded-xl bg-gold/10 flex items-center justify-center mb-5">
                  <it.icon size={20} color="#F5B700" strokeWidth={1.6} />
                </div>
                <p className="font-semibold text-sm">{it.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
