import { Routes, Route, Link, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  CheckCircle, 
  Play, 
  FileText, 
  ImageIcon, 
  ListChecks, 
  ChevronRight, 
  ArrowLeft,
  HelpCircle,
  AlertCircle,
  Trophy as TrophyIcon,
  RefreshCcw
} from 'lucide-react';
import { ACADEMY_DATA, AcademyUnit } from '../data/academy';
import React, { useState } from 'react';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';

export function AcademyView() {
  return (
    <Routes>
      <Route index element={<AcademyList />} />
      <Route path=":unitId" element={<AcademyDetail />} />
    </Routes>
  );
}

function AcademyList() {
  const { completedUnits } = useStore();

  return (
    <div className="space-y-12">
      <div className="space-y-12">
        {ACADEMY_DATA.map((module, i) => (
          <section key={module.id} className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-stone-900 text-white rounded-xl flex items-center justify-center font-bold">
                {module.id.replace('m', '')}
              </div>
              <h2 className="text-2xl font-bold">{module.title}</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {module.units.map((unit) => {
                const isCompleted = completedUnits.includes(unit.id);
                return (
                  <motion.div
                    key={unit.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <Link
                      to={`/academy/${unit.id}`}
                      className={cn(
                        "group block p-6 bg-white rounded-3xl border transition-all hover:shadow-lg",
                        isCompleted ? "border-emerald-200 bg-emerald-50/30" : "border-stone-200"
                      )}
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div className={cn(
                          "w-12 h-12 rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110",
                          isCompleted ? "bg-emerald-100 text-emerald-600" : "bg-stone-100 text-stone-600"
                        )}>
                          <BookOpen size={24} />
                        </div>
                        {isCompleted && (
                          <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-100 text-emerald-700 rounded-full text-[10px] font-bold uppercase tracking-widest">
                            <CheckCircle size={12} />
                            <span>Completata</span>
                          </div>
                        )}
                      </div>
                      <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-600 transition-colors">{unit.title}</h3>
                      <p className="text-stone-500 text-sm mb-6 line-clamp-2">{unit.description}</p>
                      <div className="flex items-center justify-between text-stone-400">
                        <div className="flex gap-3">
                          <Play size={16} />
                          <FileText size={16} />
                          <ImageIcon size={16} />
                        </div>
                        <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

function QuizContent({ quiz, onComplete, isCompleted }: { quiz: any[], onComplete: () => void, isCompleted: boolean }) {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  const handleOptionSelect = (index: number) => {
    if (showResult) return;
    setSelectedOption(index);
  };

  const handleConfirm = () => {
    const correct = quiz[currentQuestion].correctAnswer === selectedOption;
    if (correct) setScore(prev => prev + 1);
    setAnswers(prev => [...prev, correct]);
    setShowResult(true);
  };

  const handleNext = () => {
    if (currentQuestion < quiz.length - 1) {
      setCurrentQuestion(prev => prev + 1);
      setSelectedOption(null);
      setShowResult(false);
    } else {
      setIsFinished(true);
      if (score + (quiz[currentQuestion].correctAnswer === selectedOption ? 0 : 0) >= quiz.length * 0.75) {
        onComplete();
      }
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedOption(null);
    setShowResult(false);
    setScore(0);
    setAnswers([]);
    setIsFinished(false);
  };

  if (isFinished) {
    const percentage = Math.round((score / quiz.length) * 100);
    const passed = percentage >= 75;

    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="p-10 bg-white rounded-[2.5rem] border border-stone-200 shadow-xl text-center space-y-8"
      >
        <div className={cn(
          "w-24 h-24 mx-auto rounded-3xl flex items-center justify-center",
          passed ? "bg-emerald-100 text-emerald-600" : "bg-amber-100 text-amber-600"
        )}>
          {passed ? <TrophyIcon size={48} /> : <AlertCircle size={48} />}
        </div>
        
        <div className="space-y-2">
          <h2 className="text-3xl font-black">{passed ? "Ottimo lavoro!" : "Ci sei quasi!"}</h2>
          <p className="text-stone-500 text-lg">
            Hai totalizzato un punteggio di <span className="font-bold text-stone-900">{score} su {quiz.length}</span> ({percentage}%)
          </p>
        </div>

        <div className="p-6 bg-stone-50 rounded-2xl border border-stone-100 text-left">
          <h4 className="font-bold mb-3 text-sm uppercase tracking-wider text-stone-400">Feedback:</h4>
          <p className="text-stone-600 leading-relaxed">
            {passed 
              ? "Hai dimostrato una solida comprensione dei concetti fondamentali. Sei pronto per proseguire il tuo percorso di certificazione!" 
              : "Ti consigliamo di rileggere i moduli precedenti focalizzandoti sulle spiegazioni fornite durante il quiz. Prova di nuovo quando ti senti pronto."}
          </p>
        </div>

        <div className="flex gap-4">
          <button 
            onClick={resetQuiz}
            className="flex-1 py-4 bg-stone-100 hover:bg-stone-200 text-stone-900 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
          >
            <RefreshCcw size={18} /> Riprova
          </button>
          {passed && !isCompleted && (
            <button 
              onClick={onComplete}
              className="flex-1 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2"
            >
              Concludi Modulo <ChevronRight size={18} />
            </button>
          )}
        </div>
      </motion.div>
    );
  }

  const q = quiz[currentQuestion];

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center mb-4">
        <span className="text-xs font-bold uppercase tracking-widest text-stone-400">Domanda {currentQuestion + 1} di {quiz.length}</span>
        <div className="flex gap-1">
          {quiz.map((_, i) => (
            <div 
              key={i} 
              className={cn(
                "w-8 h-1.5 rounded-full transition-colors",
                i === currentQuestion ? "bg-blue-500" : i < currentQuestion ? (answers[i] ? "bg-emerald-500" : "bg-rose-500") : "bg-stone-200"
              )} 
            />
          ))}
        </div>
      </div>

      <motion.section 
        key={currentQuestion}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="p-8 bg-white rounded-3xl border border-stone-200 shadow-sm space-y-8"
      >
        <h3 className="text-2xl font-bold leading-tight">{q.question}</h3>
        
        <div className="space-y-3">
          {q.options.map((option: string, index: number) => {
            const isSelected = selectedOption === index;
            const isCorrect = index === q.correctAnswer;
            
            let variantClass = "border-stone-200 hover:border-blue-300 hover:bg-blue-50/10";
            if (showResult) {
              if (isCorrect) variantClass = "border-emerald-500 bg-emerald-50 text-emerald-900 ring-2 ring-emerald-500/20";
              else if (isSelected) variantClass = "border-rose-500 bg-rose-50 text-rose-900";
              else variantClass = "border-stone-100 opacity-50";
            } else if (isSelected) {
              variantClass = "border-blue-500 bg-blue-50 text-blue-900 ring-2 ring-blue-500/20";
            }

            return (
              <button
                key={index}
                onClick={() => handleOptionSelect(index)}
                disabled={showResult}
                className={cn(
                  "w-full text-left p-6 rounded-2xl border-2 transition-all flex items-center gap-4 group",
                  variantClass
                )}
              >
                <div className={cn(
                  "w-8 h-8 rounded-full border-2 flex items-center justify-center flex-shrink-0 font-bold",
                  isSelected ? "border-current" : "border-stone-200 group-hover:border-blue-300"
                )}>
                  {String.fromCharCode(65 + index)}
                </div>
                <span className="font-medium">{option}</span>
                {showResult && isCorrect && <CheckCircle size={20} className="ml-auto text-emerald-500" />}
                {showResult && isSelected && !isCorrect && <AlertCircle size={20} className="ml-auto text-rose-500" />}
              </button>
            );
          })}
        </div>

        {showResult && (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              "p-6 rounded-2xl border flex gap-4",
              q.correctAnswer === selectedOption ? "bg-emerald-50 border-emerald-100" : "bg-rose-50 border-rose-100"
            )}
          >
            <div className={cn(
              "w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0",
              q.correctAnswer === selectedOption ? "bg-emerald-200 text-emerald-700" : "bg-rose-200 text-rose-700"
            )}>
              <HelpCircle size={20} />
            </div>
            <div>
              <p className="text-sm font-bold mb-1">{q.correctAnswer === selectedOption ? "Corretto!" : "Non proprio..."}</p>
              <p className="text-sm text-stone-600 leading-relaxed">{q.explanation}</p>
            </div>
          </motion.div>
        )}

        <div className="flex justify-end pt-4">
          {!showResult ? (
            <button
              onClick={handleConfirm}
              disabled={selectedOption === null}
              className="px-8 py-4 bg-stone-900 hover:bg-stone-800 text-white rounded-xl font-bold transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Conferma Risposta
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition-all flex items-center gap-2"
            >
              {currentQuestion < quiz.length - 1 ? "Prossima Domanda" : "Vedi Risultati"} <ChevronRight size={18} />
            </button>
          )}
        </div>
      </motion.section>
    </div>
  );
}

function AcademyDetail() {
  const { unitId } = useParams();
  const { completeUnit, completedUnits } = useStore();
  const unit = ACADEMY_DATA.flatMap(m => m.units).find(u => u.id === unitId);

  if (!unit) return <div>Unità non trovata</div>;

  const isCompleted = completedUnits.includes(unit.id);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <Link to="/academy" className="inline-flex items-center gap-2 text-stone-500 hover:text-stone-900 font-bold transition-colors">
        <ArrowLeft size={18} />
        Torna all'Academy
      </Link>

      <header className="space-y-4">
        <h1 className="text-4xl font-black">{unit.title}</h1>
        <p className="text-stone-500 text-xl leading-relaxed">{unit.description}</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Content Tabs/Cards */}
        <div className="md:col-span-2 space-y-8">
          {unit.quiz ? (
            <QuizContent 
              quiz={unit.quiz} 
              onComplete={() => completeUnit(unit.id)} 
              isCompleted={isCompleted} 
            />
          ) : (
            <>
              {/* Audio Section */}
              {unit.audioUrl && (
                <section className="p-8 bg-white rounded-3xl border border-stone-200 shadow-sm">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
                      <Play size={20} />
                    </div>
                    <h3 className="text-xl font-bold">Lezione Audio / Podcast</h3>
                  </div>
                  <div className="bg-stone-50 p-6 rounded-2xl border border-stone-100 flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-blue-500 border border-stone-200">
                        <Play size={24} fill="currentColor" />
                      </div>
                      <div>
                        <p className="font-bold text-stone-900">Audio Lezione</p>
                        <p className="text-xs text-stone-500">Clicca per ascoltare il materiale ufficiale</p>
                      </div>
                    </div>
                    <button 
                      onClick={() => window.open(unit.audioUrl, '_blank')}
                      className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold text-sm transition-all"
                    >
                      Ascolta
                    </button>
                  </div>
                </section>
              )}

              {/* Presentation Section */}
              {unit.slideUrl && (
                <section className="p-8 bg-white rounded-3xl border border-stone-200 shadow-sm">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center">
                      <FileText size={20} />
                    </div>
                    <h3 className="text-xl font-bold">Materiale Didattico (Slide)</h3>
                  </div>
                  <button 
                    onClick={() => window.open(unit.slideUrl, '_blank')}
                    className="w-full h-48 bg-stone-50 rounded-2xl flex flex-col items-center justify-center border border-stone-100 group cursor-pointer hover:bg-stone-100 transition-all"
                  >
                    <FileText size={48} className="text-stone-300 mb-4 group-hover:text-amber-500 transition-colors" />
                    <p className="text-stone-700 font-bold">Visualizza Slide PDF</p>
                    <p className="text-[10px] text-stone-400 mt-2 uppercase tracking-widest">Documento di studio ufficiale</p>
                  </button>
                </section>
              )}

              {/* Infographic Section */}
              {unit.infographicUrl && (
                <section className="p-8 bg-white rounded-3xl border border-stone-200 shadow-sm">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 bg-purple-100 text-purple-600 rounded-xl flex items-center justify-center">
                      <ImageIcon size={20} />
                    </div>
                    <h3 className="text-xl font-bold">Approfondimento Visuale</h3>
                  </div>
                  <button 
                    onClick={() => window.open(unit.infographicUrl, '_blank')}
                    className="w-full h-48 bg-stone-100 rounded-2xl flex flex-col items-center justify-center border-2 border-dashed border-stone-200 group cursor-pointer hover:bg-stone-200 transition-all"
                  >
                    <ImageIcon size={48} className="mx-auto text-stone-300 mb-4 group-hover:text-purple-500 transition-colors" />
                    <p className="text-stone-700 font-bold">Apri Infografica</p>
                    <p className="text-[10px] text-stone-400 mt-2 uppercase tracking-widest text-center px-4">Schema riassuntivo del modulo</p>
                  </button>
                </section>
              )}
            </>
          )}
        </div>

        {/* Sidebar: Checklist & Completion */}
        <div className="space-y-8">
          <section className="p-8 bg-stone-900 text-white rounded-3xl sticky top-24">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-white/10 text-white rounded-xl flex items-center justify-center">
                <ListChecks size={20} />
              </div>
              <h3 className="text-xl font-bold">Checklist</h3>
            </div>
            <ul className="space-y-4">
              {unit.checklist.map((item, i) => (
                <li key={i} className="flex gap-3 text-sm text-stone-400">
                  <div className="mt-1 w-4 h-4 rounded border border-white/20 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => completeUnit(unit.id)}
              disabled={isCompleted}
              className={cn(
                "w-full mt-8 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2",
                isCompleted
                  ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 cursor-default"
                  : "bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20"
              )}
            >
              {isCompleted ? (
                <>
                  <CheckCircle size={18} />
                  Completata
                </>
              ) : (
                "Segna come Completata"
              )}
            </button>
            {!isCompleted && (
              <p className="text-[10px] text-stone-500 mt-4 text-center font-bold uppercase tracking-widest">
                +50 PUNTI AL COMPLETAMENTO
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
