import React, { useState, useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ArrowLeft, ArrowRight, Play, Pause, BookOpen, BrainCircuit, Code2, HelpCircle, ToggleLeft, ToggleRight, FastForward } from 'lucide-react';
import { episodes } from '../data/episodes';
import DialogBubble from '../components/episode/DialogBubble';
import LiveDemo from '../components/episode/LiveDemo';
import CodeBlock from '../components/ui/CodeBlock';

function EpisodeDetails() {
  const { slug } = useParams();
  
  // Find current episode
  const episodeIndex = episodes.findIndex((ep) => ep.slug === slug);
  const episode = episodes[episodeIndex];

  // If episode doesn't exist, we fallback
  if (!episode) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-danger">Episode Not Found</h2>
        <p className="text-text-muted">క్షమించండి, మీరు అడిగిన కథ మా వద్ద లభ్యం కాలేదు.</p>
        <Link to="/episodes" className="inline-flex items-center gap-1.5 text-primary hover:underline font-bold text-sm">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Catalog</span>
        </Link>
      </div>
    );
  }

  // Prev / Next episodes
  const prevEpisode = episodeIndex > 0 ? episodes[episodeIndex - 1] : null;
  const nextEpisode = episodeIndex < episodes.length - 1 ? episodes[episodeIndex + 1] : null;

  useEffect(() => {
    // Scroll page to top when slug changes
    window.scrollTo(0, 0);
  }, [slug]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 relative z-10 w-full">
      {/* Back Link Breadcrumb */}
      <div className="mb-6">
        <Link
          to="/episodes"
          className="inline-flex items-center gap-1 text-xs font-bold text-text-muted hover:text-primary transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-4 w-4" />
          <span>Back to Episodes</span>
        </Link>
      </div>

      {/* Episode Header */}
      <header className="mb-10 space-y-4">
        <div className="flex flex-wrap gap-2 items-center">
          <span className="rounded bg-primary/10 border border-primary/20 px-2.5 py-0.5 text-[10px] font-bold text-primary uppercase">
            {episode.category}
          </span>
          <span className="text-xs text-text-muted">{episode.readTime} read</span>
          <span className="text-text-muted">•</span>
          <span className={`text-[10px] font-bold tracking-wide px-2 py-0.5 rounded border ${
            episode.difficulty === 'Easy'
              ? 'text-emerald-800 border-emerald-200 bg-emerald-100'
              : episode.difficulty === 'Medium'
              ? 'text-amber-800 border-amber-200 bg-amber-100'
              : 'text-red-800 border-red-200 bg-red-100'
          }`}>
            {episode.difficulty}
          </span>
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight font-heading leading-tight text-text-main">
          {episode.title}
        </h1>

        <p className="text-sm sm:text-base text-text-muted leading-relaxed font-sans max-w-3xl">
          {episode.description}
        </p>
      </header>

      {/* Section Divider */}
      <hr className="border-border my-8" />

      {/* 1. Story Chat UI Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-2">
          <BookOpen className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-bold font-heading">1. The Story Conversation</h2>
        </div>

        {/* Chat box container with fixed height scroll box */}
        <div className="bg-card border border-border rounded-2xl p-4 sm:p-6 shadow-sm">
          {/* Scrollable messages area */}
          <div className="overflow-y-auto max-h-[500px] pr-2 space-y-4 scrollbar-thin">
            {episode.story.map((speaker, index) => (
              <DialogBubble key={index} speaker={speaker} />
            ))}
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <hr className="border-border my-12" />

      {/* 2. Live Demo Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Play className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-bold font-heading">2. Visual Interactive Demo</h2>
        </div>
        <p className="text-xs sm:text-sm text-text-muted leading-relaxed font-sans max-w-3xl">
          {episode.liveDemo.description}
        </p>

        <div className="dark-theme-sandbox p-6 rounded-2xl border border-border shadow-sm">
          <LiveDemo type={episode.liveDemo.type} />
        </div>
      </section>

      {/* Section Divider */}
      <hr className="border-border my-12" />

      {/* 3. Concept Section */}
      <section className="space-y-4 text-left">
        <div className="flex items-center gap-2">
          <BrainCircuit className="h-5 w-5 text-emerald-600" />
          <h2 className="text-xl font-bold font-heading">3. Technical Concept</h2>
        </div>
        <div className="bg-card border border-border p-6 rounded-2xl space-y-4 font-sans text-sm sm:text-base leading-relaxed shadow-sm">
          <h3 className="text-lg font-bold text-primary font-heading mb-2">
            {episode.concept.title}
          </h3>
          {episode.concept.paragraphs.map((p, idx) => (
            <p key={idx} className="text-text-muted">
              {p}
            </p>
          ))}
        </div>
      </section>

      {/* Section Divider */}
      <hr className="border-border my-12" />

      {/* 4. Code Block Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <Code2 className="h-5 w-5 text-primary" />
          <h2 className="text-xl font-bold font-heading">4. React Code Snippet</h2>
        </div>
        
        <CodeBlock
          code={episode.codeBlock.code}
          language={episode.codeBlock.language}
          filename={episode.codeBlock.filename}
        />
      </section>

      {/* Section Divider */}
      <hr className="border-border my-12" />

      {/* 5. Memory Analogy Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <BrainCircuit className="h-5 w-5 text-amber-600" />
          <h2 className="text-xl font-bold font-heading">5. Memory Analogy</h2>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 p-3 bg-amber-100 rounded-bl-xl border-l border-b border-border text-amber-800 text-xs font-mono font-bold tracking-wider">
            ANALOGY
          </div>
          
          <h3 className="text-lg font-bold text-amber-700 font-heading mb-4">
            {episode.memoryTrick.analogy}
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            {/* Traditional Analogy */}
            <div className="p-4 bg-slate-900/60 rounded-xl border border-border flex flex-col justify-between">
              <span className="text-xs font-semibold text-red-600 font-heading tracking-wide uppercase mb-2">
                Traditional Way
              </span>
              <p className="text-sm text-text-muted leading-relaxed font-sans">
                {episode.memoryTrick.traditional}
              </p>
            </div>

            {/* React Analogy */}
            <div className="p-4 bg-slate-900/60 rounded-xl border border-border flex flex-col justify-between">
              <span className="text-xs font-semibold text-emerald-600 font-heading tracking-wide uppercase mb-2">
                The React Way
              </span>
              <p className="text-sm text-text-muted leading-relaxed font-sans">
                {episode.memoryTrick.reactWay}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section Divider */}
      <hr className="border-border my-12" />

      {/* Previous / Next Navigation Bottom Footer */}
      <nav className="flex items-center justify-between gap-4 mt-12 pt-8 border-t border-border">
        {prevEpisode ? (
          <Link
            to={`/episode/${prevEpisode.slug}`}
            className="flex items-center gap-2 max-w-[45%] text-left group cursor-pointer"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-card border border-border group-hover:border-slate-300 transition shadow-sm">
              <ArrowLeft className="h-4 w-4 text-text-muted group-hover:text-primary transition-colors" />
            </div>
            <div className="hidden sm:block">
              <p className="text-[10px] font-bold text-text-muted tracking-wide uppercase">PREVIOUS EPISODE</p>
              <p className="text-xs font-semibold text-text-main line-clamp-1 group-hover:text-primary transition-colors">
                {prevEpisode.title.split(':')[0]}
              </p>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {nextEpisode ? (
          <Link
            to={`/episode/${nextEpisode.slug}`}
            className="flex items-center gap-2 max-w-[45%] text-right group cursor-pointer"
          >
            <div className="hidden sm:block">
              <p className="text-[10px] font-bold text-text-muted tracking-wide uppercase">NEXT EPISODE</p>
              <p className="text-xs font-semibold text-text-main line-clamp-1 group-hover:text-primary transition-colors">
                {nextEpisode.title.split(':')[0]}
              </p>
            </div>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-card border border-border group-hover:border-slate-300 transition shadow-sm">
              <ArrowRight className="h-4 w-4 text-text-muted group-hover:text-primary transition-colors" />
            </div>
          </Link>
        ) : (
          <div />
        )}
      </nav>
    </div>
  );
}

export default EpisodeDetails;
