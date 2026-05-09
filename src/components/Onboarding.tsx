import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  PenTool, 
  Dumbbell, 
  Trophy, 
  ChevronRight, 
  ChevronLeft, 
  X,
  Sparkles,
  Target,
  Zap
} from 'lucide-react';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';

const STEPS = [
  {
    title: "Benvenuto in IREB Master",
    description: "La tua piattaforma interattiva per padroneggiare l'Ingegneria dei Requisiti secondo lo standard internazionale IREB.",
    icon: Sparkles,
    color: "text-amber-500",
    bg: "bg-amber-50"
  },
  {
    title: "Academy",
    description: "Esplora moduli strutturati con audio-lezioni, infografiche e checklist per costruire solide basi teoriche.",
    icon: BookOpen,
    color: "text-blue-500",
    bg: "bg-blue-50"
  },
  {
    title: "Sandbox",
    description: "Metti in pratica la teoria scrivendo requisiti reali. Il nostro editor ti guiderà verso la perfezione con feedback istantaneo.",
    icon: PenTool,
    color: "text-emerald-500",
    bg: "bg-emerald-50"
  },
  {
    title: "Allenamento",
    description: "Sfida te stesso con esercizi mirati. Impara a riconoscere gli errori comuni e a classificare correttamente i requisiti.",
    icon: Dumbbell,
    color: "text-purple-500",
    bg: "bg-purple-50"
  },
  {
    title: "Gamification",
    description: "Ogni azione conta! Guadagna punti, sblocca badge e scala la classifica mentre diventi un esperto certificato.",
    icon: Trophy,
    color: "text-amber-600",
    bg: "bg-amber-100"
  },
  {
    title: "Sei Pronto?",
    description: "Il tuo viaggio verso l'eccellenza nell'Ingegneria dei Requisiti inizia ora. Buona fortuna!",
    icon: Target,
    color: "text-stone-900",
    bg: "bg-stone-100"
  }
];

export function Onboarding() {
  const [currentStep, setCurrentStep] = useState(0);
  const { completeOnboarding, hasCompletedOnboarding } = useStore();

  if (hasCompletedOnboarding) return null;

  const step = STEPS[currentStep];
  const isLast = currentStep === STEPS.length - 1;

  const handleNext = () => {
    if (isLast) {
      completeOnboarding();
    } else {
      setCurrentStep(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    setCurrentStep(prev => Math.max(0, prev - 1));
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-stone-900/60 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-stone-200"
      >
        {/* Progress Bar */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-stone-100 flex">
          {STEPS.map((_, i) => (
            <div 
              key={i}
              className={cn(
                "flex-1 h-full transition-all duration-500",
                i <= currentStep ? "bg-emerald-500" : "bg-transparent"
              )}
            />
          ))}
        </div>

        <button 
          onClick={completeOnboarding}
          className="absolute top-6 right-6 p-2 text-stone-400 hover:text-stone-900 hover:bg-stone-100 rounded-full transition-all"
        >
          <X size={20} />
        </button>

        <div className="p-10 pt-16 text-center space-y-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className={cn(
                "w-24 h-24 mx-auto rounded-3xl flex items-center justify-center transition-colors duration-500",
                step.bg,
                step.color
              )}>
                <step.icon size={48} strokeWidth={1.5} />
              </div>

              <div className="space-y-4">
                <h2 className="text-3xl font-black text-stone-900 tracking-tight">
                  {step.title}
                </h2>
                <p className="text-stone-500 text-lg leading-relaxed">
                  {step.description}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-between pt-4">
            <button
              onClick={handlePrev}
              disabled={currentStep === 0}
              className={cn(
                "flex items-center gap-2 px-6 py-3 font-bold rounded-2xl transition-all",
                currentStep === 0 
                  ? "text-stone-300 cursor-not-allowed" 
                  : "text-stone-500 hover:text-stone-900 hover:bg-stone-50"
              )}
            >
              <ChevronLeft size={20} />
              Indietro
            </button>

            <button
              onClick={handleNext}
              className={cn(
                "flex items-center gap-2 px-8 py-4 font-bold rounded-2xl transition-all shadow-lg",
                isLast 
                  ? "bg-stone-900 text-white hover:bg-stone-800 shadow-stone-900/20" 
                  : "bg-emerald-600 text-white hover:bg-emerald-500 shadow-emerald-600/20"
              )}
            >
              {isLast ? "Inizia Ora" : "Avanti"}
              {!isLast && <ChevronRight size={20} />}
              {isLast && <Zap size={20} fill="currentColor" />}
            </button>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-emerald-50 rounded-full blur-3xl opacity-50" />
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-amber-50 rounded-full blur-3xl opacity-50" />
      </motion.div>
    </div>
  );
}
