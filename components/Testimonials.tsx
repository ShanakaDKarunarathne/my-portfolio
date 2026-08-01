'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Star } from 'lucide-react';
import Reveal from './Reveal';
import Image from 'next/image';

const testimonials = [
  {
    initials: 'AM',
    name: 'A. Mendis',
    role: 'Marketing Lead, Placeholder Co.',
    review:
      'Shanaka captured exactly the tone we needed for our campaign — sharp edits and a great eye for pacing.',
  },
  {
    initials: 'NP',
    name: 'N. Perera',
    role: 'Event Organizer, Placeholder Events',
    review:
      'Our event recap film exceeded expectations. Professional, punctual, and creative from start to finish.',
  },
  {
    initials: 'RS',
    name: 'R. Silva',
    role: 'Founder, Placeholder Brand',
    review:
      'Working with Shanaka felt effortless — clear communication and a final product that told our story well.',
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 6000);
    return () => clearInterval(t);
  }, []);

  const current = testimonials[index];

  return (
    <section className="relative py-28 md:py-36 bg-gradient-to-b from-panel/40 via-ink to-ink">
      <div className="max-w-4xl mx-auto px-6 md:px-10 text-center">
        <Reveal>
          <p className="eyebrow justify-center flex items-center gap-3">
            <span className="goldline" />
            Client Words
            <span className="goldline rotate-180" />
          </p>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold">Testimonials</h2>
          <p className="mt-3 text-xs tracking-widest text-gray-500 uppercase">
            Placeholder content — to be replaced with real client reviews
          </p>
        </Reveal>

        <Reveal delay={0.1} className="mt-14 relative">
          <div className="relative mx-auto mb-8 aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl border border-gold/20 glow-border">
            <Image
              src="/testimonial.PNG"
              alt="Testimonial from Peshani Ekanayake, actress and influencer"
              fill
              sizes="448px"
              className="object-cover"
            />
          </div>
          <div className="glass rounded-2xl p-6 sm:p-10 glow-border min-h-[260px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
              >
                <div className="flex justify-center mb-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={18} fill="#F5B700" color="#F5B700" className="mx-0.5" />
                  ))}
                </div>
                <p className="text-lg text-gray-200 leading-relaxed">&ldquo;{current.review}&rdquo;</p>
                <div className="mt-6 flex items-center justify-center gap-3">
                  <span className="w-10 h-10 rounded-full bg-gold/15 border border-gold/40 flex items-center justify-center text-xs font-semibold text-gold">
                    {current.initials}
                  </span>
                  <div className="text-left">
                    <p className="text-sm font-medium">{current.name}</p>
                    <p className="text-xs text-gray-500">{current.role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="mt-8 flex items-center justify-center gap-3">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Show testimonial ${i + 1}`}
                className={`w-2.5 h-2.5 rounded-full transition-colors ${
                  i === index ? 'bg-gold' : 'bg-white/20'
                }`}
              />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
