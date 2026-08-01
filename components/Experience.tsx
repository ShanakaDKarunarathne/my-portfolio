'use client';

import Reveal from './Reveal';

const experience = [
  {
    period: 'Oct 2024 — Present',
    role: 'Video Editor / Videographer',
    type: 'Part-Time',
    org: 'Ceylon Hospital / Alpha Management Group',
    desc: 'Editing promotional and organizational videos, capturing professional footage, producing social media content, supporting branding and communication campaigns, and managing projects to deadline in collaboration with teams and clients.',
  },
  {
    period: 'Mar 2024 — Oct 2024',
    role: 'Video Editor / Videographer',
    type: 'Full-Time',
    org: 'Ceylon Hospital / Alpha Management Group',
    desc: 'Led full-time production of organizational and promotional video content, coordinating footage capture and post-production while supporting ongoing branding and communication campaigns across teams.',
  },
  {
    period: 'Sep 2023 — Present',
    role: 'Freelance Video Editor',
    type: '',
    org: '',
    desc: 'Delivering independent editing and videography projects for a range of clients — managing timelines, producing social content, and collaborating directly with clients from brief to final delivery.',
  },
];

export default function Experience() {
  return (
    <section id="experience" className="relative py-28 md:py-36 bg-ink">
      <div className="max-w-4xl mx-auto px-6 md:px-10">
        <Reveal className="text-center">
          <p className="eyebrow justify-center flex items-center gap-3">
            <span className="goldline" />
            Career Path
            <span className="goldline rotate-180" />
          </p>
          <h2 className="mt-4 text-3xl md:text-4xl font-bold">Experience</h2>
        </Reveal>

        <div className="mt-16 relative pl-6 sm:pl-10">
          <div className="tl-line absolute left-[7px] top-2 bottom-2 w-[2px]" />

          {experience.map((e, i) => (
            <Reveal key={e.role + e.period} delay={i * 0.1} className={`relative ${i < experience.length - 1 ? 'pb-10 sm:pb-14' : ''}`}>
              <span className="tl-dot absolute -left-6 top-1 w-4 h-4 rounded-full bg-gold sm:-left-10" />
              <p className="text-xs text-gray-500 tracking-widest uppercase">{e.period}</p>
              <h3 className="mt-2 text-lg font-semibold">
                {e.role} {e.type && <span className="text-gray-500 font-normal">— {e.type}</span>}
              </h3>
              {e.org && <p className="text-gold text-sm mt-1">{e.org}</p>}
              <p className="mt-3 text-gray-400 text-sm leading-relaxed">{e.desc}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
