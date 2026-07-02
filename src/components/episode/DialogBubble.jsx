import React, { useState } from 'react';
import { Laptop, GraduationCap, PhoneCall, Bug as BugIcon, ChevronDown, ChevronUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// Map character name to icon, avatar image, and color schemes
const getCharacterConfig = (character) => {
  switch (character) {
    case 'Team Lead':
      return {
        icon: GraduationCap,
        avatarImg: '/assets/avatars/teamlead.png',
        colorClass: 'border-sky-500/20 bg-sky-950/20 text-sky-400',
        bubbleBg: 'bg-slate-900 border-sky-500/20',
        textColor: 'text-slate-100',
        accentColor: 'text-sky-400',
        align: 'right',
        shadow: 'shadow-sky-500/5',
      };
    case 'Junior Developer':
      return {
        icon: Laptop,
        avatarImg: '/assets/avatars/junior.png',
        colorClass: 'border-purple-500/20 bg-purple-950/20 text-purple-400',
        bubbleBg: 'bg-slate-900 border-purple-500/20',
        textColor: 'text-slate-100',
        accentColor: 'text-purple-400',
        align: 'left',
        shadow: 'shadow-purple-500/5',
      };
    case 'Client':
      return {
        icon: PhoneCall,
        avatarImg: '/assets/avatars/client.png',
        colorClass: 'border-amber-500/20 bg-amber-950/20 text-amber-400',
        bubbleBg: 'bg-slate-900 border-amber-500/20',
        textColor: 'text-slate-100',
        accentColor: 'text-amber-400',
        align: 'left',
        shadow: 'shadow-amber-500/5',
      };
    case 'Bug':
    case 'Bug (optional comic relief)':
    case 'Playful Bug':
    case 'చిలిపి బగ్':
      return {
        icon: BugIcon,
        avatarImg: '/assets/avatars/bug.png',
        colorClass: 'border-red-500/20 bg-red-950/20 text-red-400',
        bubbleBg: 'bg-slate-900 border-red-500/20',
        textColor: 'text-slate-100',
        accentColor: 'text-red-400',
        align: 'left',
        shadow: 'shadow-red-500/5',
        isPlayful: true,
      };
    default:
      return {
        icon: Laptop,
        avatarImg: null,
        colorClass: 'border-slate-500/20 bg-slate-950/20 text-slate-400',
        bubbleBg: 'bg-slate-900 border-border',
        textColor: 'text-slate-100',
        accentColor: 'text-primary',
        align: 'left',
        shadow: 'shadow-none',
      };
  }
};

function DialogBubble({ speaker }) {
  const { character, nameTelugu, nameEnglish, messageTelugu, messageEnglish } = speaker;

  if (character === 'Narration') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="w-full my-6 flex justify-center"
      >
        <div className="bg-[#0B0F19] border border-border/80 rounded-xl px-6 py-4 max-w-[90%] text-center text-xs sm:text-sm text-slate-350 italic leading-relaxed font-sans shadow-md">
          {messageTelugu.split('\n').map((line, idx) => (
            <div key={idx} className="my-1">{line}</div>
          ))}
        </div>
      </motion.div>
    );
  }

  const config = getCharacterConfig(character);
  const IconComponent = config.icon;
  const isRight = config.align === 'right';
  const [showEnglish, setShowEnglish] = useState(false);

  // Playful bug shake animation
  const bubbleVariants = {
    hidden: { opacity: 0, y: 15, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { type: 'spring', stiffness: 200, damping: 18 }
    },
    shake: {
      x: [0, -4, 4, -4, 4, 0],
      transition: { duration: 0.4, repeat: Infinity, repeatDelay: 4 }
    }
  };

  return (
    <motion.div
      variants={bubbleVariants}
      initial="hidden"
      animate={config.isPlayful ? ["visible", "shake"] : "visible"}
      viewport={{ once: true }}
      className={`flex w-full gap-4 my-6 ${isRight ? 'flex-row-reverse' : 'flex-row'}`}
    >
      {/* Avatar Container */}
      <div className={`flex flex-col items-center select-none shrink-0`}>
        <div className={`flex h-14 w-14 items-center justify-center rounded-2xl border-2 overflow-hidden shadow-lg hover:scale-105 transition-transform duration-250 bg-slate-950/30 ${config.colorClass} ${config.shadow}`}>
          {config.avatarImg ? (
            <img src={config.avatarImg} alt={character} className="w-full h-full object-cover" />
          ) : (
            <IconComponent className="h-6 w-6" />
          )}
        </div>
      </div>

      {/* Bubble Box */}
      <div className={`flex flex-col max-w-[80%] sm:max-w-[70%] ${isRight ? 'items-end' : 'items-start'}`}>
        {/* Name Header */}
        <div className="flex items-center gap-2 mb-1.5 px-1 text-xs">
          <span className={`font-semibold ${config.accentColor}`}>{nameTelugu}</span>
        </div>

        {/* Bubble Message */}
        <div className={`w-full rounded-2xl border px-5 py-4 shadow-xl ${config.bubbleBg} ${config.shadow} relative`}>
          {/* Main Tanglish dialogue */}
          <p className="text-base sm:text-md text-text-main font-medium leading-relaxed font-sans">
            {messageTelugu}
          </p>

          {/* Toggle for English translation */}
          <div className="mt-3 pt-2.5 border-t border-slate-800 flex justify-end">
            <button
              onClick={() => setShowEnglish(!showEnglish)}
              className="flex items-center gap-1 text-[11px] font-semibold text-text-muted hover:text-primary transition-colors cursor-pointer"
            >
              {showEnglish ? (
                <>
                  <span>Hide Translation</span>
                  <ChevronUp className="h-3 w-3" />
                </>
              ) : (
                <>
                  <span>Translate to English</span>
                  <ChevronDown className="h-3 w-3" />
                </>
              )}
            </button>
          </div>

          {/* English translation drawer */}
          <AnimatePresence>
            {showEnglish && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="mt-2 text-xs sm:text-sm text-text-muted italic leading-relaxed bg-slate-950/60 p-3 rounded-lg border border-slate-850">
                  {messageEnglish}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}

export default DialogBubble;
