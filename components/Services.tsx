'use client';

import { Clapperboard, Video, Smartphone, CalendarDays, SlidersHorizontal, PenTool } from 'lucide-react';
import Reveal from './Reveal';

const services = [
  {
    icon: Clapperboard,
    title: 'Video Editing',
    desc: 'Professional editing for promotional videos, interviews, events, social media content, and corporate productions.',
  },
  {
    icon: Video,
    title: 'Videography',
    desc: 'Creative and cinematic video production for events, organizations, brands, and personal projects.',
  },
  {
    icon: Smartphone,
    title: 'Social Media Content',
    desc: 'Engaging short-form videos, reels, advertisements, and promotional content optimized for digital platforms.',
  },
  {
    icon: CalendarDays,
    title: 'Event Coverage',
    desc: 'Professional video coverage for events, ceremonies, campaigns, and special occasions.',
  },
  {
    icon: SlidersHorizontal,
    title: 'Colour Grading',
    desc: 'Cinematic colour correction and grading to enhance mood, quality, and visual consistency.',
  },
  {
    icon: PenTool,
    title: 'Creative Visual Design',
    desc: 'Thumbnails, posters, social media graphics, and visual assets created using Adobe Photoshop.',
  },
];

export default function Services() {
  return (
    <section id="services" className="relative py-28 md:py-36 bg-gradient-to-b from-ink via-panel/40 to-ink">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <Reveal className="text-center max-w-2xl mx-auto">
          <p className="eyebrow justify-center flex items-center gap-3">
            <span className="goldline" />
            What I Do
            <span className="goldline rotate-180" />
          </p>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold">Services</h2>
        </Reveal>

        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={(i % 3) * 0.08}>
              <div className="glass rounded-2xl p-8 card-hover glow-border h-full">
                <div className="w-12 h-12 rounded-xl bg-gold/10 flex items-center justify-center mb-6">
                  <s.icon size={22} color="#F5B700" strokeWidth={1.6} />
                </div>
                <h3 className="text-lg font-semibold">{s.title}</h3>
                <p className="mt-3 text-sm text-gray-400 leading-relaxed">{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
