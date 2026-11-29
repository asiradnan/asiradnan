'use client'
import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Home,
  Search,
  FileQuestion,
  ArrowRight
} from 'lucide-react';
import { useTheme } from '@/components/ThemeContext';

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
      ease: 'easeOut'
    }
  }
};

export default function NotFound() {
  const { isDark } = useTheme();

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-transparent">
      <motion.div
        className="relative z-10 text-center px-6 pt-16 max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="mb-8">
          <div
            className={`mx-auto w-24 h-24 rounded-full border-2 flex items-center justify-center ${
              isDark ? 'bg-gray-800 border-gray-600' : 'bg-gray-100 border-gray-300'
            }`}
          >
            <FileQuestion
              size={40}
              className={isDark ? 'text-red-400' : 'text-pink-600'}
            />
          </div>
        </motion.div>

        <motion.h2
          variants={itemVariants}
          className={`text-4xl md:text-6xl font-bold mb-6 ${isDark ? 'text-white' : 'text-black'}`}
        >
          Page Not Found
        </motion.h2>

        <motion.p
          variants={itemVariants}
          className={`text-lg md:text-xl mb-8 max-w-2xl mx-auto leading-relaxed ${
            isDark ? 'text-gray-300' : 'text-gray-700'
          }`}
        >
          Oops! The page you&apos;re looking for seems to have vanished into the digital void.
          It might have been moved, deleted, or maybe it never existed at all.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className={`p-4 rounded-lg border mb-8 max-w-md mx-auto ${
            isDark ? 'bg-gray-800/50 border-gray-700/50' : 'bg-gray-100/50 border-gray-300/50'
          }`}
        >
          <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            💡 <strong>Developer&apos;s Note:</strong> While you&apos;re here, why not check out some of my actual work?
            I promise my projects exist! 😄
          </p>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8"
        >
          <Link
            href="/"
            className={`flex items-center gap-3 px-7 py-3 rounded-full font-semibold text-lg transition-colors duration-200 shadow-lg ${
              isDark ? 'bg-white text-black hover:bg-gray-200' : 'bg-black text-white hover:bg-gray-800'
            }`}
          >
            <Home size={20} />
            Go Home
          </Link>

          <Link
            href="/projects"
            className={`flex items-center gap-3 px-6 py-3 rounded-full font-semibold text-lg border-2 transition-colors duration-200 ${
              isDark
                ? 'border-gray-400 text-gray-200 hover:bg-gray-800'
                : 'border-gray-500 text-gray-800 hover:bg-gray-100'
            }`}
          >
            <Search size={20} />
            Explore Projects
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
