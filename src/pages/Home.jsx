import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BookOpen, Code2, Play, Lightbulb, ArrowRight, Flame, Globe, Cpu, Server, Terminal, Zap } from 'lucide-react';
import { episodes } from '../data/episodes';

function Home() {
  const featuredEpisode = episodes.find((ep) => ep.featured) || episodes[0];

  const learningPaths = [
    {
      id: 'react',
      name: 'React.js Stories',
      desc: 'Learn components, state, props, and hooks through engaging developer conversations.',
      count: episodes.filter(e => e.language === 'React').length,
      icon: Code2,
      accent: '#38bdf8',
      status: 'Active'
    },
    {
      id: 'browser-internals',
      name: 'Browser Internals',
      desc: 'Understand how browsers parse HTML, build the DOM, render pixels, and execute scripts.',
      count: episodes.filter(e => e.language === 'Browser Internals').length,
      icon: Globe,
      accent: '#8b5cf6',
      status: 'Active'
    },
    {
      id: 'javascript',
      name: 'JavaScript Stories',
      desc: 'Master closures, promises, and modern ES6 features the story way.',
      count: episodes.filter(e => e.language === 'JavaScript').length,
      icon: Flame,
      accent: '#fbbf24',
      status: 'Active'
    },
    {
      id: 'typescript',
      name: 'TypeScript Stories',
      desc: 'Learn static type systems, union types, utility types, mapped types, and generics.',
      count: episodes.filter(e => e.language === 'TypeScript').length,
      icon: Terminal,
      accent: '#3178c6',
      status: 'Active'
    },
    {
      id: 'nextjs',
      name: 'Next.js Stories',
      desc: 'Master Server Components, client boundaries, routing, and complete request lifecycles.',
      count: episodes.filter(e => e.language === 'Next.js').length,
      icon: Zap,
      accent: '#10b981',
      status: 'Active'
    },
    {
      id: 'dotnet',
      name: '.NET Internals',
      desc: 'Understand the CLR, IL code, compilation, Garbage Collection, and .NET memory management.',
      count: episodes.filter(e => e.language === '.NET Internals').length,
      icon: Cpu,
      accent: '#ec4899',
      status: 'Active'
    },
    {
      id: 'aspnet',
      name: 'ASP.NET Core',
      desc: 'Master the request lifecycle, Kestrel server, middlewares, dependency injection, and MVC patterns.',
      count: episodes.filter(e => e.language === 'ASP.NET Core').length,
      icon: Server,
      accent: '#a855f7',
      status: 'Active'
    },
    {
      id: 'ai',
      name: 'AI & LLMs Stories',
      desc: 'Understand neural networks, machine learning departments, tokenization, embeddings, and context limits.',
      count: episodes.filter(e => e.language === 'AI & LLMs').length,
      icon: Cpu,
      accent: '#f43f5e',
      status: 'Active'
    }
  ];

  const features = [
    {
      title: 'Telugu Dialogues',
      desc: 'Dialogues between Junior Dev, Team Lead, and Client characters — all in Tanglish.',
      icon: BookOpen,
    },
    {
      title: 'Live Demos',
      desc: 'Not just theory. See each concept working in a live interactive visualizer.',
      icon: Play,
    },
    {
      title: 'Memory Tricks',
      desc: 'Analogies like "office lockers", "courier systems" you will never forget.',
      icon: Lightbulb,
    },
    {
      title: 'Code Examples',
      desc: 'Every story ends with a clean, real-world code snippet you can copy-paste.',
      icon: Code2,
    }
  ];

  return (
    <div className="bg-background text-text-main">

      {/* ── Hero ──────────────────────────────────────────── */}
      <section className="mx-auto max-w-4xl px-4 pt-20 pb-16 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >

          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight text-text-main">
            Learn Coding <br className="sm:hidden" />
            <span className="text-primary">Through Stories!</span>
          </h1>

          <p className="mx-auto max-w-2xl text-base sm:text-lg text-text-muted leading-relaxed">
            Skip the boring tutorials. Learn complex programming concepts through funny conversations between developer characters — all in Telugu.
          </p>

          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <Link
              to="/episodes"
              className="inline-flex items-center gap-2 rounded-md bg-primary hover:bg-primary-dark px-5 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              Start Reading Stories
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 rounded-md border border-border hover:border-slate-300 bg-card hover:bg-card-hover px-5 py-2.5 text-sm font-semibold text-text-muted transition-colors"
            >
              About Us
            </Link>
          </div>
        </motion.div>
      </section>

      <div className="border-t border-border" />

      {/* ── Featured Story ──────────────────────────────── */}
      {featuredEpisode && (
        <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xs font-bold uppercase tracking-wider text-text-muted">Featured Story</h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Link
              to={`/episode/${featuredEpisode.slug}`}
              className="group block rounded-xl border border-border bg-card hover:border-primary/40 p-6 sm:p-8 shadow-sm hover:shadow-md transition-all duration-200"
            >
              <div className="flex flex-col sm:flex-row sm:items-start gap-6">
                <div className="flex-1 space-y-3">
                  <div className="flex flex-wrap gap-2 items-center">
                    <span className="text-[11px] font-bold text-primary uppercase tracking-wide">
                      {featuredEpisode.category}
                    </span>
                    <span className="text-text-faint">·</span>
                    <span className="text-[11px] text-text-muted">{featuredEpisode.readTime} read</span>
                    <span className="text-[11px] font-semibold px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
                      {featuredEpisode.difficulty}
                    </span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-bold text-text-main group-hover:text-primary transition-colors">
                    {featuredEpisode.title}
                  </h2>
                  <p className="text-sm text-text-muted leading-relaxed">
                    {featuredEpisode.description}
                  </p>
                </div>

                <div className="shrink-0 w-24 h-24 rounded-xl bg-slate-900 border border-border flex items-center justify-center">
                  <Code2 className="h-10 w-10 text-primary/70" />
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-border flex items-center gap-1 text-sm font-semibold text-primary">
                Read Story <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </motion.div>
        </section>
      )}

      <div className="border-t border-border" />

      {/* ── Learning Paths ────────────────────────────────── */}
      <section className="mx-auto max-w-5xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h2 className="text-xl font-bold text-text-main">Learning Paths</h2>
          <p className="text-sm text-text-muted mt-1">Choose the technology you want to master</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {learningPaths.map((path, idx) => {
            const PathIcon = path.icon;
            return (
              <motion.div
                key={path.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
              >
                <Link
                  to={`/course/${path.id}`}
                  className="group block rounded-xl border border-border bg-card hover:border-slate-300 p-5 h-full shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div
                      className="w-10 h-10 rounded-lg flex items-center justify-center"
                      style={{ background: `${path.accent}12`, border: `1px solid ${path.accent}30` }}
                    >
                      <PathIcon className="h-5 w-5" style={{ color: path.accent }} />
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${path.status === 'Active'
                      ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                      : 'bg-slate-850 text-text-muted border border-border'
                      }`}>
                      {path.status}
                    </span>
                  </div>

                  <h3 className="font-semibold text-text-main mb-1.5 group-hover:text-primary transition-colors">
                    {path.name}
                  </h3>
                  <p className="text-xs text-text-muted leading-relaxed">{path.desc}</p>

                  <div className="mt-4 pt-3 border-t border-border flex justify-between items-center text-xs">
                    <span className="text-text-muted font-mono">
                      {path.status === 'Active' ? `${path.count} episodes` : 'Coming soon'}
                    </span>
                    <span className="text-primary flex items-center gap-1 font-semibold">
                      {path.status === 'Active' ? 'View Syllabus' : 'Preview'}
                      <ArrowRight className="h-3 w-3" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      <div className="border-t border-border" />

      {/* ── Why Code Kathalu ──────────────────────────────── */}
      <section className="bg-slate-900 py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-xl font-bold text-text-main">What makes Code Kathalu different?</h2>
            <p className="text-sm text-text-muted mt-1">Not just another tutorial blog</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {features.map((feature, idx) => {
              const FeatureIcon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.07 }}
                  className="flex gap-4 rounded-xl border border-border bg-card p-5 shadow-sm"
                >
                  <div className="mt-0.5 shrink-0 w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                    <FeatureIcon className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-sm text-text-main mb-1">{feature.title}</h3>
                    <p className="text-xs text-text-muted leading-relaxed">{feature.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;
