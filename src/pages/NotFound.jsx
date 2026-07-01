import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Bug, ArrowLeft, Home } from 'lucide-react';

function NotFound() {
  return (
    <div className="mx-auto max-w-md px-4 py-20 sm:py-32 text-center relative z-10 w-full flex flex-col items-center justify-center min-h-[60vh]">
      
      {/* Animated bug circle */}
      <motion.div
        animate={{
          y: [0, -10, 0],
          rotate: [0, -5, 5, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="w-20 h-20 rounded-2xl bg-danger/10 border border-danger/25 text-danger flex items-center justify-center mb-8 shadow-lg shadow-danger/5"
      >
        <Bug className="h-10 w-10 text-danger animate-pulse" />
      </motion.div>

      <h1 className="text-4xl sm:text-5xl font-extrabold font-heading text-text-main tracking-tight mb-4">
        404
      </h1>

      <h2 className="text-xl font-bold font-heading text-danger mb-4">
        లింక్ దొరకలేదు! (Page Not Found)
      </h2>

      <p className="text-sm text-text-muted leading-relaxed font-sans mb-8">
        అయ్యో! ఇక్కడ ఎలాంటి పేజీ లేదు తమ్ముడూ! మన "చిలిపి బగ్గూ గాడు" ఈ వెబ్ లింక్‌ను వైర్లతో సహా కొరికేసినట్టున్నాడు!
      </p>

      <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
        <Link
          to="/"
          className="flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-primary to-accent px-5 py-2.5 text-xs font-bold text-slate-950 hover:opacity-95 transition hover:scale-102"
        >
          <Home className="h-4 w-4" />
          <span>హోమ్ పేజీకి వెళ్ళండి (Go Home)</span>
        </Link>
        <Link
          to="/episodes"
          className="flex items-center justify-center gap-1.5 rounded-xl border border-border bg-slate-900 px-5 py-2.5 text-xs font-bold text-text-main hover:bg-slate-800 transition"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Browse Stories</span>
        </Link>
      </div>

    </div>
  );
}

export default NotFound;
