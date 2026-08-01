import { Linkedin, Mail, Youtube, Instagram, Facebook, Music2, Play } from 'lucide-react';
import { socialLinks } from '@/data/socials';

const navLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#portfolio', label: 'Portfolio' },
];
const moreLinks = [
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
];
const socials = [
  { icon: Linkedin, href: socialLinks.linkedin, label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:shanakad429@gmail.com', label: 'Email' },
  { icon: Youtube, href: socialLinks.youtube, label: 'YouTube' },
  { icon: Instagram, href: socialLinks.instagram, label: 'Instagram' },
  { icon: Facebook, href: socialLinks.facebook, label: 'Facebook' },
  { icon: Music2, href: socialLinks.tiktok, label: 'TikTok' },
];

export default function Footer() {
  return (
    <footer className="relative bg-black border-t border-gold/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 md:px-10">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-10 h-10 rounded-full border border-gold/60 flex items-center justify-center">
                <Play size={14} fill="#F5B700" stroke="none" />
              </span>
              <span className="font-semibold text-lg">
                SK<span className="text-gold">.</span>
              </span>
            </div>
            <p className="mt-4 text-sm text-gray-500 leading-relaxed">
              Video Editor, Videographer and Creative Visual Storyteller.
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-gray-500 mb-4">Navigate</p>
            <ul className="space-y-2 text-sm text-gray-400">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-gold transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-gray-500 mb-4">More</p>
            <ul className="space-y-2 text-sm text-gray-400">
              {moreLinks.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-gold transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-widest text-gray-500 mb-4">Follow</p>
            <div className="flex gap-4">
              {socials.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="social-ic">
                  <s.icon size={16} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/5 text-center text-xs text-gray-600">
          © 2026 Shanaka Karunarathna. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
