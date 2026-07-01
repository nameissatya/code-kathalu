import React, { useState } from 'react';
import { HelpCircle, CheckCircle2, AlertCircle, RefreshCw, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function Quiz({ questions = [] }) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  if (!questions || questions.length === 0) {
    return (
      <div className="p-4 text-center text-text-muted">
        No quiz available for this episode.
      </div>
    );
  }

  const currentQuestion = questions[currentIdx];

  const handleOptionSelect = (optIndex) => {
    if (isAnswered) return;
    setSelectedOpt(optIndex);
  };

  const handleSubmit = () => {
    if (selectedOpt === null || isAnswered) return;
    
    setIsAnswered(true);
    if (selectedOpt === currentQuestion.answerIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    setSelectedOpt(null);
    setIsAnswered(false);

    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((idx) => idx + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelectedOpt(null);
    setIsAnswered(false);
    setScore(0);
    setQuizFinished(false);
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6 shadow-xl max-w-2xl mx-auto my-6">
      
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-800 mb-6">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-accent animate-pulse" />
          <h3 className="font-heading text-lg font-bold">Mini Quiz</h3>
        </div>
        <span className="text-xs text-text-muted font-semibold font-mono">
          {quizFinished ? 'Finished' : `Question ${currentIdx + 1} of ${questions.length}`}
        </span>
      </div>

      <AnimatePresence mode="wait">
        {!quizFinished ? (
          <motion.div
            key={currentIdx}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
            className="space-y-6"
          >
            {/* Question Text */}
            <p className="text-base sm:text-lg font-semibold text-text-main leading-relaxed">
              {currentQuestion.question}
            </p>

            {/* Options List */}
            <div className="space-y-3">
              {currentQuestion.options.map((option, idx) => {
                let btnStyle = 'border-slate-800 bg-slate-900/60 hover:bg-slate-900 hover:border-slate-700 text-slate-200';
                
                if (selectedOpt === idx && !isAnswered) {
                  // Selected but not submitted yet
                  btnStyle = 'border-accent bg-accent/10 text-accent font-semibold ring-1 ring-accent';
                } else if (isAnswered) {
                  // After submit styling
                  if (idx === currentQuestion.answerIndex) {
                    btnStyle = 'border-success bg-success/15 text-success font-semibold ring-1 ring-success';
                  } else if (selectedOpt === idx) {
                    btnStyle = 'border-danger bg-danger/15 text-danger font-semibold ring-1 ring-danger';
                  } else {
                    btnStyle = 'border-slate-800 bg-slate-950/40 text-slate-500 opacity-60';
                  }
                }

                return (
                  <button
                    key={idx}
                    onClick={() => handleOptionSelect(idx)}
                    disabled={isAnswered}
                    className={`w-full flex items-center justify-between px-4 py-3 rounded-lg border text-left text-sm transition-all duration-200 ${btnStyle} cursor-pointer`}
                  >
                    <span>{option}</span>
                    <div className="flex items-center shrink-0">
                      {isAnswered && idx === currentQuestion.answerIndex && (
                        <CheckCircle2 className="h-4.5 w-4.5 text-success ml-2" />
                      )}
                      {isAnswered && selectedOpt === idx && idx !== currentQuestion.answerIndex && (
                        <AlertCircle className="h-4.5 w-4.5 text-danger ml-2" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Actions */}
            <div className="flex justify-end gap-3 pt-4 border-t border-slate-900">
              {!isAnswered ? (
                <button
                  onClick={handleSubmit}
                  disabled={selectedOpt === null}
                  className={`px-5 py-2 text-xs font-bold rounded-lg transition-all ${
                    selectedOpt === null
                      ? 'bg-slate-800 text-slate-500 border border-slate-850 cursor-not-allowed'
                      : 'bg-primary text-[#020617] hover:bg-sky-400 cursor-pointer hover:scale-102'
                  }`}
                >
                  Submit Answer
                </button>
              ) : (
                <button
                  onClick={handleNext}
                  className="flex items-center gap-1 bg-gradient-to-r from-primary to-accent text-[#020617] px-5 py-2 text-xs font-bold rounded-lg hover:opacity-90 hover:scale-102 transition"
                >
                  <span>{currentIdx + 1 === questions.length ? 'Show Results' : 'Next Question'}</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Explanation panel */}
            <AnimatePresence>
              {isAnswered && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`p-4 rounded-lg border mt-4 text-xs sm:text-sm leading-relaxed text-left ${
                    selectedOpt === currentQuestion.answerIndex
                      ? 'bg-success/5 border-success/20 text-success-text'
                      : 'bg-slate-900/60 border-slate-850 text-slate-350'
                  }`}
                >
                  <p className="font-bold flex items-center gap-1.5 mb-1">
                    {selectedOpt === currentQuestion.answerIndex ? (
                      <span className="text-success text-xs font-heading">✔ Correct!</span>
                    ) : (
                      <span className="text-danger text-xs font-heading">✘ Incorrect</span>
                    )}
                  </p>
                  <p className="text-text-muted mt-1 font-sans">{currentQuestion.explanation}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            key="finished"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-6 space-y-6"
          >
            <div className="w-16 h-16 rounded-full bg-primary/10 text-primary flex items-center justify-center mx-auto border border-primary/20">
              <CheckCircle2 className="h-8 w-8 text-primary" />
            </div>

            <div className="space-y-2">
              <h4 className="text-xl font-bold font-heading">Quiz Completed!</h4>
              <p className="text-sm text-text-muted">
                Your score: <span className="font-bold text-primary text-base font-mono">{score}</span> / {questions.length}
              </p>
            </div>

            {/* Score interpretation in Telugu */}
            <p className="text-xs text-text-muted font-sans italic max-w-sm mx-auto">
              {score === questions.length
                ? 'Excellent! You have understood the concept completely. Superb!'
                : 'Nice try! Read the concept details and try again.'}
            </p>

            <div className="flex justify-center pt-4">
              <button
                onClick={handleReset}
                className="flex items-center gap-1.5 px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-text-main text-xs font-bold rounded-lg transition"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                <span>Retry Quiz</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Quiz;
