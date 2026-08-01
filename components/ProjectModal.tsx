'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { X, Play } from 'lucide-react';
import { useEffect } from 'react';
import { Project } from '@/data/projects';
import Image from 'next/image';

export default function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = project ? 'hidden' : '';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  const getYoutubeEmbedUrl = (url?: string) => {
    if (!url) return '';

    try {
      const parsed = new URL(url);
      const videoId = parsed.searchParams.get('v');
      if (!videoId) return '';
      return `https://www.youtube.com/embed/${videoId}?rel=0`;
    } catch {
      return '';
    }
  };

  const youtubeEmbedUrl = getYoutubeEmbedUrl(project?.projectUrl);

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.35, ease: [0.16, 0.84, 0.44, 1] }}
            className="relative glass rounded-2xl max-w-2xl w-full max-h-[88vh] overflow-y-auto glow-border"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 border border-gold/30 flex items-center justify-center text-gold hover:bg-gold hover:text-black transition-colors"
              aria-label="Close project details"
            >
              <X size={16} />
            </button>

            <div className="aspect-video bg-gradient-to-br from-panel to-black flex items-center justify-center relative overflow-hidden">
              {youtubeEmbedUrl ? (
                <iframe
                  src={youtubeEmbedUrl}
                  title={`${project.title} preview`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 h-full w-full"
                />
              ) : (
                <>
                  {project.image && (
                    <Image
                      src={project.image}
                      alt={`${project.title} project cover`}
                      fill
                      sizes="672px"
                      className="object-cover"
                    />
                  )}
                  <div className="absolute inset-0 bg-black/25" />
                  <div className="play-btn w-16 h-16 rounded-full bg-gold flex items-center justify-center">
                    <Play size={22} fill="black" stroke="none" />
                  </div>
                </>
              )}
            </div>

            <div className="p-8">
              <p className="eyebrow">{project.catLabel}</p>
              <h3 className="mt-2 text-2xl font-bold">{project.title}</h3>
              <p className="mt-4 text-gray-400 text-sm leading-relaxed">{project.desc}</p>

              {project.projectUrl && (
                <a
                  href={project.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-black"
                >
                  Watch on YouTube
                </a>
              )}

              <div className="mt-6 grid sm:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500 uppercase text-xs tracking-widest mb-1">Client / Objective</p>
                  <p className="text-gray-300">{project.client}</p>
                </div>
                <div>
                  <p className="text-gray-500 uppercase text-xs tracking-widest mb-1">Software Used</p>
                  <p className="text-gray-300">{project.tools}</p>
                </div>
                <div>
                  <p className="text-gray-500 uppercase text-xs tracking-widest mb-1">Process</p>
                  <p className="text-gray-300">{project.process}</p>
                </div>
                <div>
                  <p className="text-gray-500 uppercase text-xs tracking-widest mb-1">Outcome</p>
                  <p className="text-gray-300">{project.outcome}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
