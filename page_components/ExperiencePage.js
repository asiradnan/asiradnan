'use client'
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
    Calendar,
    MapPin,
    Building,
    Clock,
    CheckCircle,
    ExternalLink
} from 'lucide-react';
import { useTheme } from '@/components/ThemeContext';
import { experiencesData, calculateTotalExperience } from '@/data/experienceData';

export default function ExperiencePage() {
    const { isDark } = useTheme();



    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
                delayChildren: 0.05
            }
        }
    };

    const itemVariants = {
        hidden: { y: 16, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.35,
                ease: "easeOut"
            }
        }
    };

    return (
        <div className="w-full min-h-screen bg-transparent">
            <section
                id="experience-section"
                className="w-full min-h-screen relative overflow-hidden"
            >
                {/* Main content */}
                <motion.div
                    className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {/* Header Section */}
                    <motion.div
                        className="text-center mb-8 md:mb-16"
                        variants={itemVariants}
                    >
                        <h1 className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-3 md:mb-4 mt-4 md:mt-6 lg:mt-8 leading-tight ${isDark ? 'text-white' : 'text-gray-900'}`}>
                            Experience
                        </h1>

                        <motion.p
                            variants={itemVariants}
                            className={`text-sm sm:text-base md:text-lg lg:text-xl ${isDark ? 'text-gray-300' : 'text-gray-700'} px-4 sm:px-6 md:px-10 lg:px-12 max-w-4xl mx-auto leading-relaxed tracking-wide font-medium`}
                        >
                            My professional journey in software development and technology
                        </motion.p>

                        {/* Total Experience Summary */}
                        <motion.div
                            variants={itemVariants}
                            className={`inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-6 py-2 sm:py-3 rounded-full border mt-4 sm:mt-6 md:mt-8 ${isDark
                                ? 'bg-gray-800/50 border-gray-600 text-white'
                                : 'bg-white/50 border-gray-300 text-gray-900'
                                } backdrop-blur-sm`}
                        >
                            <Clock size={18} className={isDark ? 'text-blue-400' : 'text-blue-600'} />
                            <span className="font-semibold text-xs sm:text-sm md:text-base">
                                Total Experience: {calculateTotalExperience()}
                            </span>
                        </motion.div>
                    </motion.div>

                    {/* Experience Cards */}
                    <div className="space-y-4 sm:space-y-6 md:space-y-8">
                        {experiencesData.map((exp) => (
                            <motion.div
                                key={exp.id}
                                variants={itemVariants}
                                className={`${isDark
                                    ? 'bg-gray-800/30 border-gray-700/50 hover:bg-gray-800/50 hover:border-gray-600'
                                    : 'bg-white/50 border-gray-200/50 hover:bg-white hover:border-gray-300'
                                    } border backdrop-blur-sm rounded-xl p-4 sm:p-6 md:p-8 shadow-sm hover:shadow-md transition-colors transition-shadow duration-300`}
                            >
                                {/* Header */}
                                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
                                    <div className="flex gap-3 sm:gap-4 flex-1">
                                        {/* Company Logo */}
                                        {exp.logo && (
                                            <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-lg flex items-center justify-center flex-shrink-0 ${isDark ? 'bg-white/10' : 'bg-gray-100'
                                                }`}>
                                                <img
                                                    src={exp.logo}
                                                    alt={`${exp.company} logo`}
                                                    className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
                                                    onError={(e) => {
                                                        e.target.style.display = 'none';
                                                        e.target.parentElement.innerHTML = `<div class="w-10 h-10 sm:w-12 sm:h-12 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-200'} flex items-center justify-center text-lg sm:text-xl font-bold ${isDark ? 'text-gray-400' : 'text-gray-600'}">${exp.company.charAt(0)}</div>`;
                                                    }}
                                                />
                                            </div>
                                        )}

                                        <div className="flex-1 min-w-0">
                                            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                                                <h3 className={`text-lg sm:text-xl md:text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'} break-words`}>
                                                    {exp.position}
                                                </h3>
                                                <span className={`px-3 py-1 rounded-full text-xs font-medium w-fit ${exp.type === 'Full-time'
                                                    ? (isDark ? 'bg-green-500/20 text-green-400' : 'bg-green-100 text-green-700')
                                                    : exp.type === 'Freelance'
                                                        ? (isDark ? 'bg-blue-500/20 text-blue-400' : 'bg-blue-100 text-blue-700')
                                                        : (isDark ? 'bg-orange-500/20 text-orange-400' : 'bg-orange-100 text-orange-700')
                                                    }`}>
                                                    {exp.type}
                                                </span>
                                            </div>

                                            <div className="flex items-center gap-2 mb-1 sm:mb-2">
                                                <Building size={16} className={isDark ? 'text-blue-400' : 'text-blue-600'} />
                                                <span className={`text-base sm:text-lg font-semibold ${isDark ? 'text-blue-400' : 'text-blue-600'} break-words`}>
                                                    {exp.company}
                                                </span>
                                            </div>

                                            <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 md:gap-6 mt-1 sm:mt-2">
                                                <div className="flex items-center gap-1.5 sm:gap-2">
                                                    <Calendar size={14} className={isDark ? 'text-gray-400' : 'text-gray-600'} />
                                                    <span className={`text-xs sm:text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                                                        {exp.duration}
                                                    </span>
                                                </div>
                                                <div className="flex items-center gap-1.5 sm:gap-2">
                                                    <MapPin size={14} className={isDark ? 'text-gray-400' : 'text-gray-600'} />
                                                    <span className={`text-xs sm:text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                                                        {exp.location}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                {/* Description */}
                                <p className={`text-xs sm:text-sm md:text-base ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-4 sm:mb-6 leading-relaxed`}>
                                    {exp.description}
                                </p>

                                {/* Achievements */}
                                <div className="mb-4 sm:mb-6">
                                    <h4 className={`text-xs sm:text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-2 sm:mb-3`}>
                                        Key Achievements:
                                    </h4>
                                    <ul className="space-y-1.5 sm:space-y-2">
                                        {exp.achievements.map((achievement, achIndex) => (
                                            <li key={achIndex} className="flex items-start gap-2 sm:gap-3">
                                                <CheckCircle size={14} className="text-green-500 mt-0.5 flex-shrink-0" />
                                                <span className={`text-xs sm:text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'} break-words`}>
                                                    {typeof achievement === 'string' ? (
                                                        achievement
                                                    ) : (
                                                        <>
                                                            {achievement.text}
                                                            <a
                                                                href={achievement.link.url}
                                                                target="_blank"
                                                                rel="noopener noreferrer"
                                                                className={`underline ${isDark ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'}`}
                                                            >
                                                                {achievement.link.text}
                                                            </a>
                                                        </>
                                                    )}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Technologies */}
                                <div>
                                    <h4 className={`text-xs sm:text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'} mb-2 sm:mb-3`}>
                                        Technologies Used:
                                    </h4>
                                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                                        {exp.technologies.map((tech, techIndex) => (
                                            <span
                                                key={techIndex}
                                                className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs ${isDark
                                                    ? 'bg-white/10 text-gray-300 border border-gray-600'
                                                    : 'bg-gray-100 text-gray-700 border border-gray-300'
                                                    }`}
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </section>
        </div>
    );
}