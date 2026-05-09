import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Dumbbell, CheckCircle, XCircle, AlertTriangle, Info, Zap, ArrowRight, Trophy } from 'lucide-react';
import { TRAINING_DATA, Exercise } from '../data/training';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';

export function TrainingView() {
  const { addPoints } = useStore();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showSummary, setShowSummary] = useState(false);
  const [score, setScore] = useState(0);

  const currentExercise = TRAINING_DATA[currentIndex];

  const handleAnswer = (option: string) => {
    if (isAnswered) return;
    setSelectedOption(option);
    setIsAnswered(true);
    const correct = option === currentExercise.correctAnswer;
    setIsCorrect(correct);
    if (correct) {
      setScore(prev => prev + currentExercise.points);
      addPoints(currentExercise.points);
    }
  };

  const nextExercise = () => {
    if (currentIndex < TRAINING_DATA.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
      setIsCorrect(false);
    } else {
      setShowSummary(true);
    }
  };

  const restart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setIsAnswered(false);
    setIsCorrect(false);
    setShowSummary(false);
    setScore(0);
  };

  if (showSummary) {
    return (
      <div className="max-w-2xl mx-auto text-center space-y-8 py-12">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-32 h-32 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center mx-auto border-4 border-amber-50"
        >
          <Trophy size={64} />
        </motion.div>
        <div className="space-y-4">
          <h1 className="text-4xl font-black">Allenamento Completato!</h1>
          <p className="text-stone-500 text-xl">Hai terminato questa sessione e guadagnato {score} punti.</p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-6 bg-white rounded-3xl border border-stone-200">
            <p className="text-xs text-stone-400 font-bold uppercase tracking-widest mb-1">Punteggio</p>
            <p className="text-3xl font-black text-stone-900">{score}</p>
          </div>
          <div className="p-6 bg-white rounded-3xl border border-stone-200">
            <p className="text-xs text-stone-400 font-bold uppercase tracking-widest mb-1">Precisione</p>
            <p className="text-3xl font-black text-stone-900">{Math.round((score / 100) * 100)}%</p>
          </div>
        </div>
        <button
          onClick={restart}
          className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-emerald-600/20"
        >
          Ricomincia Allenamento
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-12">
      <header className="flex items-center justify-between">
        <div className="space-y-1">
          <h1 className="text-3xl font-black flex items-center gap-3">
            <Dumbbell size={32} className="text-purple-600" />
            Modalità Allenamento
          </h1>
          <p className="text-stone-500">Esercizio {currentIndex + 1} di {TRAINING_DATA.length}</p>
        </div>
        <div className="w-32 bg-stone-100 h-2 rounded-full overflow-hidden">
          <div
            className="bg-purple-500 h-full transition-all duration-500"
            style={{ width: `${((currentIndex + 1) / TRAINING_DATA.length) * 100}%` }}
          />
        </div>
      </header>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentExercise.id}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="space-y-8"
        >
          {/* Question Card */}
          <div className="p-8 bg-white rounded-3xl border border-stone-200 shadow-sm space-y-6">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-[10px] font-bold uppercase tracking-widest">
                {currentExercise.type === 'find_error' ? 'TROVA L\'ERRORE' : 
                 currentExercise.type === 'classify' ? 'CLASSIFICA' : 
                 'CORREGGI'}
              </span>
              <span className="px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-[10px] font-bold uppercase tracking-widest">
                {currentExercise.points} PTI
              </span>
            </div>
            
            <h2 className="text-2xl font-bold leading-relaxed text-stone-800">
              {currentExercise.type === 'find_error' ? 'Identifica l\'errore in questo requisito:' : 
               currentExercise.type === 'classify' ? 'Classifica questo requisito:' : 
               'Correggi questo requisito:'}
            </h2>

            <div className="p-6 bg-stone-900 text-white rounded-2xl text-xl font-medium italic border-l-4 border-purple-500">
              "{currentExercise.content}"
            </div>

            <div className="grid grid-cols-1 gap-4">
              {currentExercise.options?.map((option) => (
                <button
                  key={option}
                  onClick={() => handleAnswer(option)}
                  disabled={isAnswered}
                  className={cn(
                    "p-4 rounded-xl border-2 text-left font-bold transition-all flex items-center justify-between",
                    !isAnswered && "border-stone-100 bg-stone-50 hover:border-purple-500 hover:bg-purple-50",
                    isAnswered && option === currentExercise.correctAnswer && "border-emerald-500 bg-emerald-50 text-emerald-700",
                    isAnswered && option === selectedOption && option !== currentExercise.correctAnswer && "border-red-500 bg-red-50 text-red-700",
                    isAnswered && option !== selectedOption && option !== currentExercise.correctAnswer && "border-stone-100 bg-stone-50 opacity-50"
                  )}
                >
                  <span>{option}</span>
                  {isAnswered && option === currentExercise.correctAnswer && <CheckCircle size={20} />}
                  {isAnswered && option === selectedOption && option !== currentExercise.correctAnswer && <XCircle size={20} />}
                </button>
              ))}
            </div>
          </div>

          {/* Feedback Card */}
          <AnimatePresence>
            {isAnswered && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={cn(
                  "p-8 rounded-3xl border shadow-lg space-y-4",
                  isCorrect ? "bg-emerald-50 border-emerald-200" : "bg-red-50 border-red-200"
                )}
              >
                <div className="flex items-center gap-3">
                  {isCorrect ? (
                    <div className="w-10 h-10 bg-emerald-500 text-white rounded-full flex items-center justify-center">
                      <CheckCircle size={24} />
                    </div>
                  ) : (
                    <div className="w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center">
                      <XCircle size={24} />
                    </div>
                  )}
                  <h3 className="text-xl font-black uppercase tracking-tight">
                    {isCorrect ? 'Corretto!' : 'Sbagliato'}
                  </h3>
                </div>
                <p className="text-stone-700 font-medium">{currentExercise.explanation}</p>
                <button
                  onClick={nextExercise}
                  className="w-full mt-4 py-4 bg-stone-900 hover:bg-stone-800 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2"
                >
                  {currentIndex < TRAINING_DATA.length - 1 ? 'Prossimo Esercizio' : 'Termina Allenamento'}
                  <ArrowRight size={18} />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </AnimatePresence>

      {/* Pro Tip */}
      <div className="p-6 bg-blue-50 rounded-2xl border border-blue-100 flex gap-4">
        <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
          <Info size={20} />
        </div>
        <div>
          <h4 className="font-bold text-blue-900 mb-1">Suggerimento</h4>
          <p className="text-sm text-blue-700 leading-relaxed">
            Ricorda che in IREB, i requisiti di qualità (non funzionali) devono essere misurabili. Se un requisito è soggettivo, è ambiguo!
          </p>
        </div>
      </div>
    </div>
  );
}
