'use client'
import React, { useState, useMemo, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Code2, Database, Monitor, Github, ExternalLink, Puzzle,
  LayoutGrid, Layers, Smartphone, ChevronRight, ArrowUp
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

const getCategoryIcon = (category) => {
  switch (category) {
    case 'All': return LayoutGrid;
    case 'Full Stack': return Layers;
    case 'Android': return Smartphone;
    case 'Mini Projects': return Puzzle;
    case 'Front End': return Monitor;
    case 'Backend': return Database;
    default: return Code2;
  }
};

const ProjectsPage = () => {
  const { isDark } = useTheme();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const savedCategory = sessionStorage.getItem('projectCategory');
    if (savedCategory) {
      setSelectedCategory(savedCategory);
    }
  }, []);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    sessionStorage.setItem('projectCategory', category);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const categories = useMemo(
    () => ['All', ...new Set(projectsData.map(project => project.category))],
    []
  );

  const filteredProjects = useMemo(
    () =>
      selectedCategory === 'All'
        ? projectsData
        : projectsData.filter(project => project.category === selectedCategory),
    [selectedCategory]
  );

  return (
    <div className="w-full min-h-screen pt-24 pb-16 px-4 sm:px-6 lg:px-8 bg-transparent">
      <motion.button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 z-50 p-4 rounded-full shadow-lg ${isDark
          ? 'bg-white text-black hover:bg-gray-200'
          : 'bg-black text-white hover:bg-gray-800'
          } transition-colors duration-300`}
        initial={{ opacity: 0, scale: 0 }}
        animate={{
          opacity: showScrollTop ? 1 : 0,
          scale: showScrollTop ? 1 : 0
        }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        transition={{ duration: 0.2 }}
        style={{
          pointerEvents: showScrollTop ? 'auto' : 'none'
        }}
        aria-label="Scroll to top"
      >
        <ArrowUp size={24} />
      </motion.button>
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <h1 className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-3 md:mb-4 mt-4 md:mt-6 lg:mt-8 leading-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>Projects</h1>
          <p className={`text-base sm:text-lg md:text-xl ${isDark ? 'text-gray-300' : 'text-gray-700'} px-4 sm:px-6 md:px-10 lg:px-12 max-w-4xl mx-auto leading-relaxed tracking-wide font-medium`}>
            A showcase of my work, passion projects, and technical achievements.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => {
            const Icon = getCategoryIcon(category);
            const isSelected = selectedCategory === category;
            const count = category === 'All' 
              ? projectsData.length 
              : projectsData.filter(p => p.category === category).length;

            return (
              <button
                key={category}
                onClick={() => handleCategorySelect(category)}
                className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold cursor-pointer transition-colors duration-200 ${isSelected
                    ? isDark
                      ? 'bg-white text-black shadow-lg'
                      : 'bg-gray-900 text-white shadow-lg'
                    : isDark
                      ? 'bg-gray-900 text-gray-400 hover:bg-gray-800 hover:text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-900'
                  }`}
              >
                <Icon size={16} />
                <span>{category}</span>
                <span className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                  isSelected
                    ? isDark ? 'bg-black/10' : 'bg-white/20'
                    : isDark ? 'bg-gray-800' : 'bg-gray-200'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <motion.div
          key={selectedCategory}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {filteredProjects.map((project, index) => {
            const isLcpCandidate = index === 0;
            const visibleSkills = project.skills ? project.skills.slice(0, 4) : [];
            const extraSkillsCount = project.skills ? Math.max(0, project.skills.length - 4) : 0;

            return (
              <div
                key={project.id}
                id={`project-${project.id}`}
                className={`group flex flex-col rounded-2xl border overflow-hidden transition-colors duration-200 ${
                  isDark
                    ? 'bg-gray-900/40 border-gray-800 hover:border-gray-700 hover:bg-gray-900/70'
                    : 'bg-white border-gray-200 hover:border-gray-300 shadow-xs'
                }`}
              >
                {/* 1. Edge-to-Edge Thumbnail */}
                <Link
                  href={`/projects/${project.slug}`}
                  className={`relative aspect-video w-full overflow-hidden border-b block ${
                    isDark ? 'bg-gray-950 border-gray-800/80' : 'bg-gray-50 border-gray-100'
                  }`}
                >
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={project.name}
                      fill
                      priority={isLcpCandidate}
                      fetchPriority={isLcpCandidate ? "high" : undefined}
                      loading={isLcpCandidate ? undefined : "lazy"}
                      className="object-contain"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full">
                      <Code2 size={48} className="text-gray-400" />
                    </div>
                  )}
                </Link>

                {/* Card Body */}
                <div className="p-5 sm:p-6 flex flex-col flex-grow">
                  {/* 2. Skills Eyebrow */}
                  {visibleSkills.length > 0 && (
                    <div
                      className="mb-1.5 text-xs truncate text-gray-500"
                      title={project.skills.join(', ')}
                    >
                      {visibleSkills.map((skill, idx) => (
                        <React.Fragment key={skill}>
                          <span className={isDark ? 'text-gray-400' : 'text-gray-500'}>{skill}</span>
                          {idx < visibleSkills.length - 1 && (
                            <span className="mx-1.5 opacity-50">·</span>
                          )}
                        </React.Fragment>
                      ))}
                      {extraSkillsCount > 0 && (
                        <span className="ml-1.5 opacity-75">+{extraSkillsCount}</span>
                      )}
                    </div>
                  )}

                  {/* 3. Project Name */}
                  <Link
                    href={`/projects/${project.slug}`}
                    className={`text-xl font-bold leading-snug mb-2.5 transition-colors block ${
                      isDark ? 'text-white hover:text-gray-300' : 'text-gray-900 hover:text-gray-600'
                    }`}
                  >
                    {project.name}
                  </Link>

                  {/* 4. Description */}
                  <p
                    className={`text-sm leading-relaxed line-clamp-2 mb-5 flex-grow ${
                      isDark ? 'text-gray-400' : 'text-gray-600'
                    }`}
                  >
                    {project.shortDescription}
                  </p>

                  {/* 5. Action Links Footer */}
                  <div
                    className={`flex items-center justify-between pt-3.5 mt-auto border-t ${
                      isDark ? 'border-gray-800/80' : 'border-gray-100'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      {project.playStoreLink && (
                        <a
                          href={project.playStoreLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${
                            isDark
                              ? 'text-gray-300 hover:text-white'
                              : 'text-gray-700 hover:text-black'
                          }`}
                        >
                          <PlayStoreIcon className="w-3.5 h-3.5" />
                          <span>Play Store</span>
                        </a>
                      )}
                      {project.liveLink && (
                        <a
                          href={project.liveLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1.5 text-xs font-semibold transition-colors ${
                            isDark
                              ? 'text-gray-300 hover:text-white'
                              : 'text-gray-700 hover:text-black'
                          }`}
                        >
                          <ExternalLink size={13} />
                          <span>Live Site</span>
                        </a>
                      )}
                      {project.githubLink && (
                        <a
                          href={project.githubLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.name} GitHub repository`}
                          title="Source Code"
                          className={`inline-flex items-center gap-1 text-xs font-medium transition-colors ${
                            isDark
                              ? 'text-gray-400 hover:text-white'
                              : 'text-gray-500 hover:text-black'
                          }`}
                        >
                          <Github size={14} />
                          {!project.liveLink && !project.playStoreLink && <span>Code</span>}
                        </a>
                      )}
                    </div>

                    <Link
                      href={`/projects/${project.slug}`}
                      className={`inline-flex items-center gap-1 text-xs font-semibold transition-colors ${
                        isDark
                          ? 'text-white hover:text-gray-300'
                          : 'text-gray-900 hover:text-gray-600'
                      }`}
                    >
                      <span>Details</span>
                      <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </motion.div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-20">
            <h3 className="text-xl font-semibold">No projects found</h3>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectsPage;