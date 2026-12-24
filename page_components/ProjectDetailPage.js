'use client'
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Code2, Lightbulb, Trophy, ExternalLink, Github, ArrowLeft, ArrowRight, ChevronLeft, ChevronRight, Play
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useTheme } from '@/components/ThemeContext';
import { projectsData } from '@/data/projectsData';

const PlayStoreIcon = ({ className = "" }) => (
  <svg className={className} viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <path d="M1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924z" fill="#4285F4" />
    <path d="M13.544 10.989l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973z" fill="#34A853" />
    <path d="M13.544 13.056l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z" fill="#EA4335" />
    <path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594z" fill="#FBBC04" />
  </svg>
);

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.35, delay: i * 0.05, ease: 'easeOut' }
  })
};

const renderInlineFormatting = (text, isDark) =>
  text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className={`px-1.5 py-0.5 rounded text-[0.9em] ${
            isDark ? 'bg-gray-800 text-gray-200' : 'bg-gray-100 text-gray-800'
          }`}
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });

const renderDescription = (text, isDark) => {
  const trimmed = text.trim();
  const lines = trimmed.split('\n').map(l => l.trim()).filter(l => l.length > 0);

  const hasBullets = lines.some(l => l.startsWith('- '));

  if (hasBullets) {
    return (
      <ul className={`space-y-2.5 text-base sm:text-[17px] leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
        {lines.map((line, i) => {
          const content = line.startsWith('- ') ? line.slice(2) : line;
          return (
            <li key={i} className="flex items-start gap-3">
              <span className={`mt-2 h-1.5 w-1.5 rounded-full flex-shrink-0 ${isDark ? 'bg-blue-400' : 'bg-blue-500'}`} />
              <span className="min-w-0 break-words">{renderInlineFormatting(content, isDark)}</span>
            </li>
          );
        })}
      </ul>
    );
  }

  return (
    <div className={`space-y-4 text-base sm:text-[17px] leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
      {lines.map((line, i) => (
        <p key={i}>{line}</p>
      ))}
    </div>
  );
};

const getYouTubeId = (url) => {
  if (!url) return null;
  const match = url.match(
    /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?v=|embed\/|shorts\/))([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : null;
};

const ProjectDetailPage = ({ project }) => {
  const { isDark } = useTheme();
  const galleryImages = project.images?.length ? project.images : (project.image ? [project.image] : []);
  const youtubeId = getYouTubeId(project.videoUrl);
  const [activeImageIndex, setActiveImageIndex] = React.useState(0);
  const [isPlayingVideo, setIsPlayingVideo] = React.useState(false);
  const currentImage = galleryImages[activeImageIndex] || project.image;
  const hasMultipleImages = galleryImages.length > 1;
  const isVideoSlide = Boolean(youtubeId) && activeImageIndex === 0;
  const pointerStartX = React.useRef(null);
  const thumbContainerRef = React.useRef(null);
  const thumbRefs = React.useRef([]);
  const isFirstRender = React.useRef(true);

  React.useEffect(() => {
    setIsPlayingVideo(false);
  }, [activeImageIndex, project.id]);

  const goPrevImage = React.useCallback(() => {
    setActiveImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length);
  }, [galleryImages.length]);

  const goNextImage = React.useCallback(() => {
    setActiveImageIndex((prev) => (prev + 1) % galleryImages.length);
  }, [galleryImages.length]);

  React.useEffect(() => {
    if (!hasMultipleImages) return;
    const onKeyDown = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if (e.key === 'ArrowLeft') goPrevImage();
      if (e.key === 'ArrowRight') goNextImage();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [hasMultipleImages, goPrevImage, goNextImage]);

  React.useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const container = thumbContainerRef.current;
    const el = thumbRefs.current[activeImageIndex];
    if (container && el) {
      const targetLeft = el.offsetLeft - (container.clientWidth - el.clientWidth) / 2;
      container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  }, [activeImageIndex]);

  const handlePointerDown = (e) => {
    if (!hasMultipleImages || isPlayingVideo) return;
    pointerStartX.current = e.clientX;
  };

  const handlePointerUp = (e) => {
    if (!hasMultipleImages || isPlayingVideo || pointerStartX.current === null) return;
    const dx = e.clientX - pointerStartX.current;
    pointerStartX.current = null;
    if (Math.abs(dx) < 40) return;
    if (dx < 0) goNextImage();
    else goPrevImage();
  };

  const currentIndex = projectsData.findIndex((p) => p.id === project.id);
  const prevProject = currentIndex > 0 ? projectsData[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < projectsData.length - 1
      ? projectsData[currentIndex + 1]
      : null;

  const primaryBtnClass = `inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 py-2 sm:px-3.5 sm:py-2.5 lg:px-3 xl:px-3.5 rounded-lg font-semibold text-xs sm:text-sm whitespace-nowrap transition-colors duration-200 ${
    isDark
      ? 'bg-white hover:bg-gray-200 text-black'
      : 'bg-gray-900 hover:bg-gray-800 text-white'
  }`;

  const secondaryBtnClass = `inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2.5 py-2 sm:px-3.5 sm:py-2.5 lg:px-3 xl:px-3.5 rounded-lg font-semibold text-xs sm:text-sm whitespace-nowrap border transition-colors duration-200 ${
    isDark
      ? 'border-gray-700 bg-gray-900/60 hover:bg-gray-800 hover:border-gray-600 text-gray-200'
      : 'border-gray-300 bg-white hover:bg-gray-100 text-gray-800'
  }`;

  return (
    <div className={`min-h-screen overflow-x-clip pt-20 pb-16 px-4 sm:px-6 lg:px-8 bg-transparent ${isDark ? 'text-white' : 'text-gray-900'}`}>
      <div className="max-w-6xl mx-auto">

        {/* Navigation */}
        <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={0}>
          <Link
            href="/projects"
            className={`inline-flex items-center gap-2 mb-6 text-sm font-semibold transition-colors duration-200 ${isDark ? 'text-gray-400 hover:text-white' : 'text-gray-600 hover:text-gray-900'}`}
          >
            <ArrowLeft size={18} />
            Back to Projects
          </Link>
        </motion.div>

        {/* Hero: Side-by-side Header + Media Gallery on desktop */}
        <div className={`grid grid-cols-1 gap-8 lg:gap-10 items-center mb-10 lg:mb-12 ${currentImage ? 'lg:grid-cols-12' : ''}`}>
          {/* Header (Left Col) */}
          <motion.div
            className={`min-w-0 flex flex-col gap-5 ${currentImage ? 'lg:col-span-5' : ''} ${hasMultipleImages ? 'lg:-mt-6' : ''}`}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={1}
          >
            <div>
              <h1 className="text-2xl sm:text-3xl xl:text-4xl font-extrabold mb-3 tracking-tight">
                {project.name}
              </h1>
              <p className={`text-base sm:text-lg leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                {project.shortDescription}
              </p>
            </div>

            {/* Action Buttons: single primary CTA + secondary links */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-2.5 lg:gap-2 xl:gap-2.5">
              {project.playStoreLink && (
                <a href={project.playStoreLink} target="_blank" rel="noopener noreferrer" className={primaryBtnClass}>
                  <PlayStoreIcon className="w-3.5 h-3.5 sm:w-[17px] sm:h-[17px] shrink-0" /> Play Store
                </a>
              )}
              {project.liveLink && (
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={project.playStoreLink ? secondaryBtnClass : primaryBtnClass}
                >
                  <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" /> {project.playStoreLink ? 'Website' : 'Live Site'}
                </a>
              )}
              {project.githubLink && (
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={project.liveLink || project.playStoreLink ? secondaryBtnClass : primaryBtnClass}
                >
                  <Github className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
                  <span>
                    <span className="hidden sm:inline">Source </span>Code
                  </span>
                </a>
              )}
            </div>
          </motion.div>

          {/* Main Image & Optional Screenshot Gallery (Right Col) */}
          {currentImage && (
            <motion.div
              className="min-w-0 w-full lg:col-span-7"
              variants={fadeUp}
              initial="hidden"
              animate="visible"
              custom={2}
            >
              <div
                onPointerDown={handlePointerDown}
                onPointerUp={handlePointerUp}
                onPointerCancel={() => { pointerStartX.current = null; }}
                className={`group relative aspect-video w-full rounded-2xl overflow-hidden border shadow-lg touch-pan-y select-none ${
                  hasMultipleImages && !isPlayingVideo ? 'cursor-grab active:cursor-grabbing' : ''
                } ${
                  isDark ? 'border-gray-800 bg-gray-900' : 'border-gray-200 bg-gray-50'
                }`}
              >
                {isVideoSlide && isPlayingVideo ? (
                  <iframe
                    src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
                    title={`${project.name} promo video`}
                    className="absolute inset-0 h-full w-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen
                  />
                ) : (
                  <>
                    <Image
                      src={currentImage}
                      alt={`Screenshot ${activeImageIndex + 1} of ${project.name} — ${project.category}`}
                      fill
                      priority
                      fetchPriority="high"
                      draggable={false}
                      className="object-contain pointer-events-none"
                      sizes="(max-width: 1024px) 100vw, 660px"
                    />

                    {isVideoSlide && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsPlayingVideo(true);
                        }}
                        onPointerDown={(e) => e.stopPropagation()}
                        aria-label={`Play ${project.name} promo video`}
                        className="group/play absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex items-center gap-2 pl-4 pr-5 py-2.5 rounded-full bg-gray-950/85 hover:bg-gray-950 text-white shadow-xl ring-1 ring-white/20 backdrop-blur-sm transition-all duration-200 hover:scale-105 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                      >
                        <Play size={17} className="fill-current" />
                        <span className="text-sm font-semibold tracking-tight">Watch Promo</span>
                      </button>
                    )}
                  </>
                )}

                {hasMultipleImages && (
                  <>
                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); goPrevImage(); }}
                      onPointerDown={(e) => e.stopPropagation()}
                      aria-label="Previous screenshot"
                      className={`absolute left-2.5 top-1/2 -translate-y-1/2 z-10 p-1.5 sm:p-2 rounded-full border backdrop-blur-sm transition-all duration-200 ${
                        isDark
                          ? 'bg-black/60 hover:bg-black/80 border-white/15 text-white'
                          : 'bg-white/85 hover:bg-white border-gray-300 text-gray-900 shadow-sm'
                      }`}
                    >
                      <ChevronLeft size={20} />
                    </button>

                    <button
                      type="button"
                      onClick={(e) => { e.stopPropagation(); goNextImage(); }}
                      onPointerDown={(e) => e.stopPropagation()}
                      aria-label="Next screenshot"
                      className={`absolute right-2.5 top-1/2 -translate-y-1/2 z-10 p-1.5 sm:p-2 rounded-full border backdrop-blur-sm transition-all duration-200 ${
                        isDark
                          ? 'bg-black/60 hover:bg-black/80 border-white/15 text-white'
                          : 'bg-white/85 hover:bg-white border-gray-300 text-gray-900 shadow-sm'
                      }`}
                    >
                      <ChevronRight size={20} />
                    </button>

                    {!isPlayingVideo && (
                      <div
                        className={`absolute bottom-2.5 right-2.5 z-10 px-2.5 py-0.5 rounded-full text-xs font-semibold tabular-nums backdrop-blur-sm ${
                          isDark
                            ? 'bg-black/65 text-gray-200 border border-white/10'
                            : 'bg-white/85 text-gray-800 border border-gray-300/80 shadow-sm'
                        }`}
                      >
                        {activeImageIndex + 1} / {galleryImages.length}
                      </div>
                    )}
                  </>
                )}
              </div>

              {hasMultipleImages && (
                <div
                  ref={thumbContainerRef}
                  className="mt-3 mx-auto w-fit max-w-full flex items-center justify-start gap-2.5 overflow-x-auto py-1 px-0.5"
                >
                  {galleryImages.map((imgSrc, idx) => {
                    const isSelected = idx === activeImageIndex;
                    return (
                      <button
                        key={imgSrc}
                        ref={(el) => { thumbRefs.current[idx] = el; }}
                        type="button"
                        onClick={() => setActiveImageIndex(idx)}
                        aria-label={`View screenshot ${idx + 1} of ${project.name}`}
                        aria-pressed={isSelected}
                        className={`relative h-12 w-20 sm:h-14 sm:w-24 rounded-lg overflow-hidden border-2 transition-colors duration-200 shrink-0 ${
                          isSelected
                            ? 'border-blue-500'
                            : isDark
                              ? 'border-gray-800 bg-gray-900/70 opacity-65 hover:opacity-100 hover:border-gray-700'
                              : 'border-gray-200 bg-gray-100 opacity-70 hover:opacity-100 hover:border-gray-300'
                        }`}
                      >
                        <Image
                          src={imgSrc}
                          alt={`${project.name} thumbnail ${idx + 1}`}
                          fill
                          className="object-contain p-0.5"
                          sizes="96px"
                        />
                        {idx === 0 && youtubeId && (
                          <span
                            aria-hidden="true"
                            className="absolute inset-0 flex items-center justify-center bg-black/20"
                          >
                            <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-950/85 text-white ring-1 ring-white/25 shadow">
                              <Play size={11} className="fill-current ml-0.5" />
                            </span>
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              )}
            </motion.div>
          )}
        </div>

        <div className={`pt-10 border-t grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12 ${isDark ? 'border-gray-800/80' : 'border-gray-200/80'}`}>

          {/* Main Content (Left Col) */}
          <div className="min-w-0 md:col-span-2 space-y-9">
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={3}>
              <h2 className={`text-xl sm:text-2xl font-bold mb-4 flex items-center gap-2.5 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                <Code2 size={22} className="text-blue-500" /> About the Project
              </h2>
              {renderDescription(project.fullDescription, isDark)}
            </motion.div>

            {project.motivation && (
              <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={4}>
                <h2 className={`text-xl sm:text-2xl font-bold mb-4 flex items-center gap-2.5 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  <Lightbulb size={22} className="text-yellow-500" /> Motivation
                </h2>
                <p className={`text-base sm:text-[17px] leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  {project.motivation}
                </p>
              </motion.div>
            )}

            {project.result && (
              <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={5}>
                <h2 className={`text-xl sm:text-2xl font-bold mb-4 flex items-center gap-2.5 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  <Trophy size={22} className="text-green-500" /> Result & Impact
                </h2>
                <p className={`text-base sm:text-[17px] leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  {project.result}
                </p>
              </motion.div>
            )}
          </div>

          {/* Sidebar (Right Col) */}
          <div className="min-w-0 space-y-8">
            {/* Overview Card */}
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={4}>
              <h2 className={`text-xs uppercase tracking-wider font-bold mb-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Project Info</h2>
              <div className="space-y-3">
                <div className={`pb-3 border-b ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
                  <span className={`block text-xs mb-0.5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Category</span>
                  <span className={`font-semibold text-base ${isDark ? 'text-white' : 'text-gray-900'}`}>{project.category}</span>
                </div>
                {project.duration && (
                  <div className={`pb-3 border-b ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
                    <span className={`block text-xs mb-0.5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Timeline</span>
                    <span className={`font-semibold text-base ${isDark ? 'text-white' : 'text-gray-900'}`}>{project.duration}</span>
                  </div>
                )}
                {project.status && (
                  <div className={`pb-3 border-b ${isDark ? 'border-gray-800' : 'border-gray-200'}`}>
                    <span className={`block text-xs mb-0.5 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Status</span>
                    <span className={`font-semibold text-base ${isDark ? 'text-white' : 'text-gray-900'}`}>{project.status}</span>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Tech Stack */}
            <motion.div variants={fadeUp} initial="hidden" animate="visible" custom={5}>
              <h2 className={`text-xs uppercase tracking-wider font-bold mb-4 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>Technologies</h2>
              <div className="flex flex-wrap gap-2">
                {project.skills.map((skill) => (
                  <span key={skill} className={`px-3 py-1.5 rounded-md text-xs font-semibold shadow-sm ${isDark ? 'bg-gray-800 text-gray-200 border border-gray-700' : 'bg-gray-100 text-gray-800 border border-gray-200'}`}>
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>

          </div>
        </div>

        {/* Previous / Next Project Navigation */}
        {(prevProject || nextProject) && (
          <motion.nav
            aria-label="Project navigation"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={6}
            className={`mt-14 pt-8 border-t grid grid-cols-1 sm:grid-cols-2 gap-4 ${
              isDark ? 'border-gray-800' : 'border-gray-200'
            }`}
          >
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className={`group flex flex-col p-5 rounded-xl border transition-colors duration-200 ${
                  isDark
                    ? 'bg-gray-900/40 border-gray-800 hover:border-gray-700 hover:bg-gray-900/70'
                    : 'bg-gray-50/70 border-gray-200 hover:border-gray-300 hover:bg-gray-100/70'
                }`}
              >
                <span className={`inline-flex items-center gap-1.5 text-xs font-medium mb-1.5 ${
                  isDark ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  <ArrowLeft size={14} className="transition-transform group-hover:-translate-x-0.5" />
                  Previous Project
                </span>
                <span className={`font-bold text-base ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {prevProject.name}
                </span>
              </Link>
            ) : (
              <div className="hidden sm:block" />
            )}

            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className={`group flex flex-col sm:items-end sm:text-right p-5 rounded-xl border transition-colors duration-200 ${
                  isDark
                    ? 'bg-gray-900/40 border-gray-800 hover:border-gray-700 hover:bg-gray-900/70'
                    : 'bg-gray-50/70 border-gray-200 hover:border-gray-300 hover:bg-gray-100/70'
                }`}
              >
                <span className={`inline-flex items-center gap-1.5 text-xs font-medium mb-1.5 ${
                  isDark ? 'text-gray-400' : 'text-gray-500'
                }`}>
                  Next Project
                  <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
                </span>
                <span className={`font-bold text-base ${isDark ? 'text-white' : 'text-gray-900'}`}>
                  {nextProject.name}
                </span>
              </Link>
            )}
          </motion.nav>
        )}

      </div>
    </div>
  );
};

export default ProjectDetailPage;
