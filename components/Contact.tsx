'use client';

import { useState, FormEvent } from 'react';
import { Mail, Phone, Linkedin, MapPin } from 'lucide-react';
import Reveal from './Reveal';
import { socialLinks } from '@/data/socials';

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    // Wire this up to your form service of choice (Formspree, Resend, an API route, etc.)
    setSent(true);
  }

  return (
    <section id="contact" className="relative py-28 md:py-36 bg-ink overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[85vw] max-w-[600px] h-[300px] bg-gold/10 blur-[130px] rounded-full" />
      <div className="relative max-w-6xl mx-auto px-6 md:px-10">
        <Reveal className="text-center max-w-2xl mx-auto">
          <p className="eyebrow justify-center flex items-center gap-3">
            <span className="goldline" />
            Get In Touch
            <span className="goldline rotate-180" />
          </p>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold">Let&apos;s Create Something Amazing</h2>
          <p className="mt-4 text-gray-400">
            Have a video project, event, promotional campaign, or creative idea? Let&apos;s discuss how
            we can bring your vision to life.
          </p>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12">
          <Reveal className="space-y-5">
            <a
              href="mailto:shanakad429@gmail.com"
              className="glass rounded-xl p-5 flex items-center gap-4 card-hover glow-border"
            >
              <span className="w-11 h-11 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                <Mail size={18} color="#F5B700" />
              </span>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Email</p>
                <p className="text-sm font-medium">shanakad429@gmail.com</p>
              </div>
            </a>
            <a href="tel:+94761299377" className="glass rounded-xl p-5 flex items-center gap-4 card-hover glow-border">
              <span className="w-11 h-11 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                <Phone size={18} color="#F5B700" />
              </span>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Phone</p>
                <p className="text-sm font-medium">+94 76 129 9377 / +94 72 169 9377</p>
              </div>
            </a>
            <a
              href={socialLinks.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="glass rounded-xl p-5 flex items-center gap-4 card-hover glow-border"
            >
              <span className="w-11 h-11 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                <Linkedin size={18} color="#F5B700" />
              </span>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest">LinkedIn</p>
                <p className="text-sm font-medium">Shanaka Karunarathne</p>
              </div>
            </a>
            <div className="glass rounded-xl p-5 flex items-center gap-4">
              <span className="w-11 h-11 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
                <MapPin size={18} color="#F5B700" />
              </span>
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-widest">Location</p>
                <p className="text-sm font-medium">Sri Lanka</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-8 glow-border space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="fullname" className="text-xs text-gray-500 uppercase tracking-widest">
                    Full Name
                  </label>
                  <input
                    id="fullname"
                    type="text"
                    required
                    className="mt-2 w-full rounded-lg border border-white/10 focus:border-gold px-4 py-3 text-sm outline-none transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="text-xs text-gray-500 uppercase tracking-widest">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    className="mt-2 w-full rounded-lg border border-white/10 focus:border-gold px-4 py-3 text-sm outline-none transition-colors"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="phone" className="text-xs text-gray-500 uppercase tracking-widest">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    className="mt-2 w-full rounded-lg border border-white/10 focus:border-gold px-4 py-3 text-sm outline-none transition-colors"
                    placeholder="+94 7X XXX XXXX"
                  />
                </div>
                <div>
                  <label htmlFor="project-type" className="text-xs text-gray-500 uppercase tracking-widest">
                    Project Type
                  </label>
                  <select
                    id="project-type"
                    className="mt-2 w-full rounded-lg border border-white/10 focus:border-gold px-4 py-3 text-sm outline-none transition-colors text-gray-300"
                  >
                    <option>Video Editing</option>
                    <option>Videography</option>
                    <option>Social Media Content</option>
                    <option>Event Coverage</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="budget" className="text-xs text-gray-500 uppercase tracking-widest">
                  Estimated Budget
                </label>
                <input
                  id="budget"
                  type="text"
                  className="mt-2 w-full rounded-lg border border-white/10 focus:border-gold px-4 py-3 text-sm outline-none transition-colors"
                  placeholder="e.g. LKR 30,000 – 50,000"
                />
              </div>

              <div>
                <label htmlFor="message" className="text-xs text-gray-500 uppercase tracking-widest">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  required
                  className="mt-2 w-full rounded-lg border border-white/10 focus:border-gold px-4 py-3 text-sm outline-none transition-colors resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-lg bg-gold text-black font-semibold text-sm hover:shadow-[0_0_35px_rgba(245,183,0,0.5)] transition-shadow duration-300"
              >
                Send Project Inquiry
              </button>

              {sent && (
                <p className="text-xs text-gray-500 text-center">
                  Thanks — your inquiry has been prepared. Connect a form service to receive submissions.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
