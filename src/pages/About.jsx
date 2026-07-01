import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Laptop, GraduationCap, PhoneCall, Bug, BookOpen, ArrowLeft } from 'lucide-react';

function About() {
  const characters = [
    {
      name: 'Team Lead 👨‍🏫',
      role: 'Mentor & Architect',
      desc: 'A senior developer with rich experience. He patiently answers every junior developer question using real-world analogies.',
      icon: GraduationCap,
      color: 'text-sky-400 bg-sky-950/20 border-sky-500/20'
    },
    {
      name: 'Junior Developer 👨‍💻',
      role: 'Enthusiastic Learner',
      desc: 'A fresh developer just starting their career. He works hard to implement features and learns step-by-step with the Team Lead\'s guidance.',
      icon: Laptop,
      color: 'text-purple-400 bg-purple-950/20 border-purple-500/20'
    },
    {
      name: 'Client 📞',
      role: 'Demanding Business Owner',
      desc: 'A business owner who sends new requests daily. He keeps the team on their toes, constantly asking for faster website updates.',
      icon: PhoneCall,
      color: 'text-amber-400 bg-amber-950/20 border-amber-500/20'
    },
    {
      name: 'Playful Bug 🐞',
      role: 'Comic Relief & Troublemaker',
      desc: 'His job is to crawl into the code, create bugs, and chew the wires. Always ready to mess up doorbells and gift boxes!',
      icon: Bug,
      color: 'text-red-400 bg-red-950/20 border-red-500/20'
    }
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 relative z-10 w-full">
      
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight font-heading">
          Our Story
        </h1>
        <p className="text-sm text-text-muted leading-relaxed font-sans">
          Why was COD 'E' Kathalu created? What is the core idea behind it?
        </p>
      </div>

      {/* Narrative grid */}
      <div className="space-y-12">
        
        {/* The Problem & Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="space-y-4 text-left">
            <h2 className="text-xl sm:text-2xl font-bold font-heading text-primary">
              Why learn through stories?
            </h2>
            <p className="text-sm text-text-muted leading-relaxed font-sans">
              Standard programming tutorials are often filled with dry text and complex terminology. This can be overwhelming and confusing for beginners.
            </p>
            <p className="text-sm text-text-muted leading-relaxed font-sans">
              However, the human brain remembers stories and dialogues much better. That is why we designed each programming topic as a fun conversation between developer characters, helping the concepts stick in your memory.
            </p>
          </div>
          
          <div className="bg-card border border-border p-6 rounded-2xl flex flex-col justify-center items-center text-center space-y-4 shadow-xl">
            <BookOpen className="h-12 w-12 text-primary animate-pulse" />
            <h3 className="text-md font-bold font-heading">"Story-driven Education"</h3>
            <p className="text-xs text-text-muted max-w-xs font-sans leading-relaxed">
              Using real-world analogies—like house painting for the Virtual DOM and doorbells for useState—you learn the deep mechanics without reading boring documentation.
            </p>
          </div>
        </div>

        {/* The Characters introducing */}
        <div className="space-y-6 pt-8 border-t border-slate-900">
          <h2 className="text-xl sm:text-2xl font-bold font-heading text-left text-accent">
            Meet the Characters
          </h2>
          <p className="text-xs sm:text-sm text-text-muted text-left max-w-2xl font-sans">
            All our stories revolve around these four characters. They are members of our web development team!
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6">
            {characters.map((char) => {
              const CharIcon = char.icon;
              return (
                <motion.div
                  key={char.name}
                  whileHover={{ scale: 1.01 }}
                  className="bg-card border border-border/80 hover:border-slate-700 rounded-xl p-5 flex gap-4 text-left transition duration-200"
                >
                  <div className={`h-12 w-12 rounded-2xl border flex items-center justify-center shrink-0 ${char.color}`}>
                    <CharIcon className="h-6 w-6" />
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="text-sm font-bold font-heading text-text-main">{char.name}</h3>
                    <p className="text-[10px] font-bold text-text-muted tracking-wide uppercase">{char.role}</p>
                    <p className="text-xs text-text-muted leading-relaxed font-sans">{char.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Tech Stack */}
        <div className="pt-8 border-t border-slate-900 text-left space-y-4">
          <h2 className="text-xl sm:text-2xl font-bold font-heading text-primary">
            Technology Stack
          </h2>
          <p className="text-sm text-text-muted font-sans leading-relaxed">
            This platform is built with the latest technologies to be fast, beautiful, and responsive on all devices:
          </p>
          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono text-xs text-text-muted mt-4">
            <li className="flex items-center gap-1.5 bg-slate-900/50 p-2.5 rounded border border-border">
              <span className="h-2 w-2 rounded-full bg-sky-400"></span>
              <span>React 19 (Vite)</span>
            </li>
            <li className="flex items-center gap-1.5 bg-slate-900/50 p-2.5 rounded border border-border">
              <span className="h-2 w-2 rounded-full bg-sky-400"></span>
              <span>React Router 7</span>
            </li>
            <li className="flex items-center gap-1.5 bg-slate-900/50 p-2.5 rounded border border-border">
              <span className="h-2 w-2 rounded-full bg-sky-400"></span>
              <span>Tailwind CSS v4</span>
            </li>
            <li className="flex items-center gap-1.5 bg-slate-900/50 p-2.5 rounded border border-border">
              <span className="h-2 w-2 rounded-full bg-purple-400"></span>
              <span>Framer Motion</span>
            </li>
            <li className="flex items-center gap-1.5 bg-slate-900/50 p-2.5 rounded border border-border">
              <span className="h-2 w-2 rounded-full bg-purple-400"></span>
              <span>Lucide React</span>
            </li>
            <li className="flex items-center gap-1.5 bg-slate-900/50 p-2.5 rounded border border-border">
              <span className="h-2 w-2 rounded-full bg-purple-400"></span>
              <span>Prism Highlighter</span>
            </li>
          </ul>
        </div>

        {/* Footer Actions */}
        <div className="pt-8 border-t border-slate-900 text-center">
          <Link
            to="/episodes"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-accent px-6 py-3.5 text-sm font-bold text-slate-950 hover:opacity-95 hover:scale-102 transition"
          >
            <ArrowLeft className="h-4.5 w-4.5" />
            <span>Go to Episode Catalog</span>
          </Link>
        </div>

      </div>
    </div>
  );
}

export default About;
