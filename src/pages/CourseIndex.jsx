import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, ArrowLeft, Code2, Zap, Clock, Sparkles, Lock, ThumbsUp, CheckCircle, ArrowRight, Flame, Globe, Cpu, Server, Terminal } from 'lucide-react';
import { episodes } from '../data/episodes';

function CourseIndex() {
  const { courseId } = useParams();
  const [votedCourses, setVotedCourses] = useState({});

  // Normalize course details
  const courseDetails = {
    react: {
      name: 'React.js',
      title: 'React.js Stories (React.js Development)',
      desc: 'Learn components, state, props, and hooks easily through engaging developer stories.',
      languageKey: 'React',
      icon: Code2,
      color: 'from-sky-400 to-blue-500 shadow-sky-500/10',
      active: true,
      syllabus: [
        {
          category: 'React Basics',
          desc: 'What is React? How do we build components?'
        },
        {
          category: 'State Management',
          desc: 'How do we manage data? What is the difference between Props and State?'
        },
        {
          category: 'Advanced React',
          desc: 'Immer, Redux Flow, Async Thunks, RTK Query, Rendering Internals, and Fiber.'
        }
      ]
    },
    'browser-internals': {
      name: 'Browser Internals',
      title: 'Browser Internals Stories ',
      desc: 'Understand how browsers parse HTML, build the DOM, render pixels, and execute scripts.',
      languageKey: 'Browser Internals',
      icon: Globe,
      color: 'from-purple-400 to-indigo-500 shadow-indigo-500/10',
      active: true,
      syllabus: [
        {
          category: 'Browser Foundations',
          desc: 'How URL navigation works, networking, and initial file fetches.'
        }
      ]
    },
    javascript: {
      name: 'JavaScript',
      title: 'JavaScript Stories (JavaScript Core)',
      desc: 'Master variables, closures, promises, and modern ES6 features.',
      languageKey: 'JavaScript',
      icon: Flame,
      color: 'from-amber-400 to-orange-500 shadow-amber-500/10',
      active: true,
      syllabus: [
        {
          category: 'JS Foundations',
          desc: 'Variables, Scopes, Closures, and Hoisting.'
        },
        {
          category: 'Asynchronous JS',
          desc: 'Callbacks, Promises, Async/Await, and the Event Loop.'
        },
        {
          category: 'Object Oriented JS',
          desc: 'Prototypes, Classes, Inheritance, and `this` keyword.'
        }
      ]
    },
    typescript: {
      name: 'TypeScript',
      title: 'TypeScript Stories (Static Type Systems)',
      desc: 'Learn static type systems, union types, utility types, mapped types, and generics.',
      languageKey: 'TypeScript',
      icon: Terminal,
      color: 'from-blue-400 to-indigo-500 shadow-indigo-500/10',
      active: true,
      syllabus: [
        {
          category: 'TypeScript Basics',
          desc: 'Basic types, type inference, interfaces, type aliases, union types, and dynamic checking.'
        },
        {
          category: 'TypeScript Advanced',
          desc: 'Keyof & typeof dynamic operations, conditional types, mapped types, utility types, and generics.'
        }
      ]
    },
    nextjs: {
      name: 'Next.js',
      title: 'Next.js Stories (Full Stack Web Apps)',
      desc: 'Master Server Components, client boundaries, routing, and complete request lifecycles.',
      languageKey: 'Next.js',
      icon: Zap,
      color: 'from-emerald-400 to-teal-500 shadow-emerald-500/10',
      active: true,
      syllabus: [
        {
          category: 'Next.js Basics',
          desc: 'Server components vs Client components, layout architecture, routing mechanisms, and data revalidation.'
        },
        {
          category: 'Next.js Advanced',
          desc: 'Server Actions, request lifecycles, and form state tracking with useFormStatus and useActionState.'
        }
      ]
    },
    dotnet: {
      name: '.NET Internals',
      title: '.NET Internals Stories (CLR & C# Runtime)',
      desc: 'Understand how C# code runs under the hood, compiled to IL, executed by CLR, and optimized by JIT.',
      languageKey: '.NET Internals',
      icon: Cpu,
      color: 'from-pink-400 to-rose-500 shadow-rose-500/10',
      active: true,
      syllabus: [
        {
          category: 'CLR Foundations',
          desc: 'Execution pipeline, Common Language Runtime (CLR), Intermediate Language (IL), JIT Compilation, CTS & CLS, Assemblies & Metadata.'
        },
        {
          category: 'Memory Management',
          desc: 'Local variables stack frames, Managed Heap reference types, and Garbage Collection generations.'
        },
        {
          category: 'Advanced C# Runtime',
          desc: 'Delegates & Events notification models, async/await thread allocation, ThreadPool reuse, and Dependency Injection scopes.'
        }
      ]
    },
    aspnet: {
      name: 'ASP.NET Core',
      title: 'ASP.NET Core Stories (Web Application Architecture)',
      desc: 'Understand Kestrel server, middleware pipeline, routing mechanisms, controllers, services, and repository layers.',
      languageKey: 'ASP.NET Core',
      icon: Server,
      color: 'from-violet-400 to-fuchsia-500 shadow-violet-500/10',
      active: true,
      syllabus: [
        {
          category: 'Request Lifecycle',
          desc: 'How a request enters the application, welcome gate check by Kestrel Server, middleware pipeline layers, and routing to controllers.'
        }
      ]
    },
    ai: {
      name: 'AI & LLMs',
      title: 'AI & LLMs Stories (Artificial Intelligence)',
      desc: 'Understand neural networks, machine learning departments, tokenization, embeddings, and context limits.',
      languageKey: 'AI & LLMs',
      icon: Cpu,
      color: 'from-rose-400 to-pink-500 shadow-rose-500/10',
      active: true,
      syllabus: [
        {
          category: 'Artificial Intelligence',
          desc: 'Explore Artificial Intelligence vs Machine Learning, Neural Network departments, Tokenization, Context Windows, and Vector Embeddings.'
        }
      ]
    }
  };

  const course = courseDetails[courseId?.toLowerCase()];

  if (!course) {
    return (
      <div className="mx-auto max-w-xl px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-danger">Course Not Found</h2>
        <p className="text-text-muted">Sorry, the requested course is not available.</p>
        <Link to="/" className="inline-flex items-center gap-1.5 text-primary hover:underline font-bold text-sm">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    );
  }

  // Filter episodes for active course
  const courseEpisodes = episodes.filter(
    (ep) => ep.language?.toLowerCase() === course.languageKey.toLowerCase()
  );

  const handleVote = () => {
    setVotedCourses((prev) => ({
      ...prev,
      [courseId]: true
    }));
  };

  const CourseIcon = course.icon;
  const isVoted = votedCourses[courseId];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8 relative z-10 w-full">
      {/* Back Button */}
      <div className="mb-6">
        <Link
          to="/"
          className="inline-flex items-center gap-1 text-xs font-bold text-text-muted hover:text-primary transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Learning Paths</span>
        </Link>
      </div>

      {/* Course Hero Banner */}
      <header className="relative rounded-2xl border border-border bg-card p-6 sm:p-10 overflow-hidden mb-12 shadow-sm">
        {/* Glow behind icon */}
        <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-primary/5 blur-[50px] pointer-events-none"></div>

        <div className="flex flex-col md:flex-row gap-8 items-center justify-between">
          <div className="space-y-4 max-w-2xl text-left">
            <div className="flex flex-wrap gap-2 items-center">
              <span className={`rounded-full px-3 py-1 text-[10px] font-bold tracking-wider uppercase border ${course.active
                ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                : 'bg-amber-100 text-amber-800 border-amber-200'
                }`}>
                {course.active ? 'ACTIVE COURSE' : 'COMING SOON'}
              </span>
              <span className="text-xs text-text-muted">
                {course.active ? `${courseEpisodes.length} Episodes available` : 'In Production'}
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-heading leading-tight text-text-main">
              {course.title}
            </h1>

            <p className="text-sm sm:text-base text-text-muted leading-relaxed font-sans">
              {course.desc}
            </p>
          </div>

          <div className="shrink-0 flex justify-center">
            <div className={`w-28 h-28 rounded-2xl bg-gradient-to-br ${course.color} p-0.5 shadow-md`}>
              <div className="w-full h-full rounded-2xl bg-background flex items-center justify-center">
                <CourseIcon className="h-12 w-12 text-primary" />
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Curriculum syllabus list */}
      <section className="space-y-8 text-left">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold font-heading flex items-center gap-2">
            <BookOpen className="h-6 w-6 text-primary" />
            <span>Course Curriculum Syllabus</span>
          </h2>
        </div>

        {course.active ? (
          // Active Course: Render structured topics index
          <div className="space-y-8">
            {course.syllabus.map((section, idx) => {
              const sectionEpisodes = courseEpisodes.filter(
                (ep) => ep.category === section.category
              );

              return (
                <div key={idx} className="bg-card border border-border rounded-2xl p-6 space-y-4 shadow-sm">
                  <div className="border-b border-border pb-3">
                    <h3 className="text-lg font-bold text-primary font-heading">
                      {section.category}
                    </h3>
                    <p className="text-xs text-text-muted mt-1 font-sans">
                      {section.desc}
                    </p>
                  </div>

                  <div className="divide-y divide-border space-y-2">
                    {sectionEpisodes.map((ep, epIdx) => (
                      <div
                        key={ep.id}
                        className="pt-3 first:pt-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 group"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-semibold text-text-muted">
                              Lesson {epIdx + 1}:
                            </span>
                            <span className="text-[10px] font-bold tracking-wide px-2 py-0.5 rounded border border-emerald-200 bg-emerald-100 text-emerald-800">
                              {ep.difficulty}
                            </span>
                          </div>
                          <Link
                            to={`/episode/${ep.slug}`}
                            className="text-sm sm:text-base font-bold text-text-main group-hover:text-primary transition-colors block"
                          >
                            {ep.title}
                          </Link>
                          <p className="text-xs text-text-muted line-clamp-1 max-w-2xl font-sans">
                            {ep.description}
                          </p>
                        </div>

                        <div className="flex items-center gap-4 self-end sm:self-auto">
                          <span className="text-xs text-text-muted flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            <span>{ep.readTime}</span>
                          </span>
                          <Link
                            to={`/episode/${ep.slug}`}
                            className="px-4 py-2 bg-card border border-border text-xs font-bold text-primary rounded-lg hover:bg-primary hover:text-white hover:border-primary transition duration-300 flex items-center gap-1"
                          >
                            <span>Read Story</span>
                            <ArrowRight className="h-3 w-3" />
                          </Link>
                        </div>
                      </div>
                    ))}
                    {sectionEpisodes.length === 0 && (
                      <p className="text-xs text-text-muted italic pt-2">No lessons available under this topic yet.</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          // Coming Soon Course: Render planned curriculum outline & vote button
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              {course.syllabus.map((section, idx) => (
                <div key={idx} className="bg-card border border-border rounded-xl p-5 flex gap-4 items-start shadow-sm transition-opacity duration-300">
                  <div className="h-8 w-8 rounded-lg bg-slate-900 border border-border flex items-center justify-center shrink-0 text-amber-500">
                    <Lock className="h-4 w-4" />
                  </div>
                  <div className="space-y-1 text-left">
                    <h3 className="text-sm sm:text-base font-bold font-heading text-text-main">
                      {section.category}
                    </h3>
                    <p className="text-xs text-text-muted leading-relaxed font-sans">
                      {section.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Voting / Interactive Interest Box */}
            <div className="bg-card border border-border rounded-2xl p-6 flex flex-col justify-between text-center relative overflow-hidden shadow-md min-h-[300px]">
              <div className="absolute top-0 right-0 p-3 bg-primary/10 rounded-bl-xl border-l border-b border-border text-primary text-[9px] font-mono font-bold tracking-wider uppercase">
                INTERACTIVE
              </div>

              <div className="space-y-4 mt-4">
                <Sparkles className="h-10 w-10 text-primary mx-auto animate-pulse" />
                <h3 className="text-lg font-bold font-heading text-text-main">
                  Want this course sooner?
                </h3>
                <p className="text-xs text-text-muted leading-relaxed font-sans">
                  We are currently scripting these topics. If you want this course released next, cast your vote to show your interest!
                </p>
              </div>

              <div className="mt-8">
                <AnimatePresence mode="wait">
                  {isVoted ? (
                    <motion.div
                      key="voted"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      className="w-full py-3 bg-emerald-100 border border-emerald-200 text-emerald-800 font-bold rounded-xl text-xs flex items-center justify-center gap-1.5"
                    >
                      <CheckCircle className="h-4.5 w-4.5 text-emerald-600" />
                      <span>Thank you! Your vote has been recorded!</span>
                    </motion.div>
                  ) : (
                    <motion.button
                      key="vote-btn"
                      onClick={handleVote}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full py-3 bg-gradient-to-r from-primary to-violet-600 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1.5 shadow-sm cursor-pointer transition-transform"
                    >
                      <ThumbsUp className="h-4 w-4 text-white" />
                      <span>Vote for this Course</span>
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default CourseIndex;
