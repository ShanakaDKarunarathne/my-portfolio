'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play } from 'lucide-react';

const links = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#portfolio', label: 'Portfolio' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-400 ${
        solid ? 'bg-black/85 backdrop-blur-xl shadow-[0_1px_0_rgba(245,183,0,0.12)]' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-10 flex items-center justify-between h-20">
        <a href="#home" className="flex items-center gap-2" aria-label="Shanaka Karunarathna — Home">
          <span className="w-10 h-10 rounded-full border border-gold/60 flex items-center justify-center">
            <Play size={14} fill="#F5B700" stroke="none" />
          </span>
          <span className="font-semibold tracking-wide text-lg">
            SK<span className="text-gold">.</span>
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-9 text-sm tracking-wide text-gray-200">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="nav-link">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden lg:inline-flex items-center gap-2 border border-gold text-gold text-sm font-medium px-5 py-2.5 rounded-full hover:bg-gold hover:text-black transition-colors duration-300"
        >
          Hire Me
        </a>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/5"
          aria-label="Toggle menu"
          aria-expanded={open}
        >
          <motion.span
            animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
            className="w-6 h-[1.5px] bg-white block"
          />
          <motion.span
            animate={open ? { opacity: 0 } : { opacity: 1 }}
            className="w-6 h-[1.5px] bg-white block"
          />
          <motion.span
            animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
            className="w-6 h-[1.5px] bg-white block"
          />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-black/95 backdrop-blur border-t border-gold/10"
          >
            <ul className="flex flex-col px-4 sm:px-8 py-6 gap-5 text-gray-200 text-base">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)}>
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#contact" onClick={() => setOpen(false)} className="text-gold">
                  Hire Me →
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
