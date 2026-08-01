'use client';

import { motion } from 'framer-motion';
import { GraduationCap, BadgeCheck, BookOpen } from 'lucide-react';
import Reveal from './Reveal';

const professionalSkills = [
  { name: 'Video Editing', level: 92, label: 'Advanced' },
  { name: 'Videography', level: 88, label: 'Advanced' },
  { name: 'Adobe Photoshop', level: 80, label: 'Proficient' },
  { name: 'Visual Storytelling', level: 90, label: 'Advanced' },
  { name: 'Colour Grading', level: 82, label: 'Proficient' },
  { name: 'Content Creation', level: 86, label: 'Experienced' },
  { name: 'Creative Direction', level: 78, label: 'Experienced' },
  { name: 'Social Media Video Production', level: 88, label: 'Advanced' },
];

const softSkills = [
  'Communication',
  'Creativity & Innovation',
  'Time Management',
  'Teamwork & Collaboration',
  'Problem Solving',
];

const education = [
  {
    icon: GraduationCap,
    title: 'BHSc in Health Information and Communication Technology',
    org: 'Gampaha Wickramarachchi University of Indigenous Medicine · Currently Reading',
  },
  {
    icon: BadgeCheck,
    title: 'Certificate in Non-Linear Video Editing',
    org: 'SLIOP',
  },
  {
    icon: BookOpen,
    title: 'Diploma in English',
    org: 'English Bee Academy',
  },
];

function SkillBar({ name, level, label }: { name: string; level: number; label: string }) {
  return (
    <div>
      <div className="flex justify-between text-sm mb-2">
        <span>{name}</span>
        <span className="text-gold text-xs">{label}</span>
      </div>
      <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 1.2, ease: [0.16, 0.84, 0.44, 1] }}
          className="h-full bg-gold rounded-full"
        />
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 md:py-36 bg-gradient-to-b from-ink via-panel/40 to-ink">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <Reveal className="text-center">
          <p className="eyebrow justify-center flex items-center gap-3">
            <span className="goldline" />
            Capabilities
            <span className="goldline rotate-180" />
          </p>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold">Skills</h2>
        </Reveal>

        <div className="mt-16 grid lg:grid-cols-2 gap-14">
          <Reveal>
            <h3 className="text-sm uppercase tracking-widest text-gray-500 mb-6">Professional Skills</h3>
            <div className="space-y-5">
              {professionalSkills.map((s) => (
                <SkillBar key={s.name} {...s} />
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <h3 className="text-sm uppercase tracking-widest text-gray-500 mb-6">Soft Skills</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {softSkills.map((s, i) => (
                <div
                  key={s}
                  className={`glass rounded-xl p-5 card-hover glow-border ${
                    i === softSkills.length - 1 ? 'sm:col-span-2' : ''
                  }`}
                >
                  <p className="text-gold text-xs uppercase tracking-widest mb-1">Skill</p>
                  <p className="font-medium">{s}</p>
                </div>
              ))}
            </div>

            <h3 className="text-sm uppercase tracking-widest text-gray-500 mt-12 mb-6">
              Education &amp; Qualifications
            </h3>
            <div className="space-y-4">
              {education.map((ed) => (
                <div key={ed.title} className="glass rounded-xl p-5 flex gap-4 items-start card-hover glow-border">
                  <ed.icon size={22} color="#F5B700" strokeWidth={1.4} className="mt-1 shrink-0" />
                  <div>
                    <p className="font-medium text-sm">{ed.title}</p>
                    <p className="text-gray-500 text-xs mt-1">{ed.org}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
