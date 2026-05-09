import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PenTool, CheckCircle, AlertTriangle, XCircle, Info, Copy, Zap, Trash2, Layout, Sliders, PlayCircle, Eye, Settings } from 'lucide-react';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';

interface ValidationIssue {
  message: string;
  suggestion: string;
}

interface ValidationResult {
  status: 'conforme' | 'migliorabile' | 'non_conforme';
  issues: ValidationIssue[];
}

type EarsPattern = 'ubiquitous' | 'event_driven' | 'state_driven' | 'unwanted' | 'optional' | 'complex';

const EARS_PATTERNS = [
  { id: 'ubiquitous', name: 'Ubiquitous', icon: Layout, desc: 'Requisiti sempre attivi.', formula: 'Il <sistema> deve <risposta>.' },
  { id: 'event_driven', name: 'Event-driven', icon: PlayCircle, desc: 'Requisiti che rispondono a un evento.', formula: 'Quando <evento>, il <sistema> deve <risposta>.' },
  { id: 'state_driven', name: 'State-driven', icon: Settings, desc: 'Requisiti attivi solo in certi stati.', formula: 'Mentre <stato>, il <sistema> deve <risposta>.' },
  { id: 'unwanted', name: 'Unwanted Behavior', icon: XCircle, desc: 'Gestione di errori o comportamenti indesiderati.', formula: 'Se <evento>, allora il <sistema> deve <risposta>.' },
  { id: 'optional', name: 'Optional', icon: eyeShowIcon(), desc: 'Funzionalità disponibili solo sotto certe condizioni.', formula: 'Dove <opzione>, il <sistema> deve <risposta>.' },
];

function eyeShowIcon() {
  return Eye;
}

const INITIAL_DATA = {
  system: '',
  response: '',
  trigger: '',
  precondition: '',
  action: '',
  object: '',
};

export function SandboxView() {
  const { addPoints } = useStore();
  const [pattern, setPattern] = useState<EarsPattern>('ubiquitous');
  const [formData, setFormData] = useState(INITIAL_DATA);
  const [finalRequirement, setFinalRequirement] = useState('');
  const [validation, setValidation] = useState<ValidationResult | null>(null);

  // Generate requirement string based on EARS pattern
  useEffect(() => {
    const { system, response, trigger, precondition } = formData;
    if (!system || !response) {
      setFinalRequirement('');
      return;
    }

    let req = '';
    const sys = system.trim();
    const resp = response.trim();

    switch (pattern) {
      case 'ubiquitous':
        req = `Il ${sys} deve ${resp}.`;
        break;
      case 'event_driven':
        req = `Quando ${trigger}, il ${sys} deve ${resp}.`;
        break;
      case 'state_driven':
        req = `Mentre ${precondition}, il ${sys} deve ${resp}.`;
        break;
      case 'unwanted':
        req = `Se ${trigger}, allora il ${sys} deve ${resp}.`;
        break;
      case 'optional':
        req = `Dove ${precondition}, il ${sys} deve ${resp}.`;
        break;
      default:
        req = `Il ${sys} deve ${resp}.`;
    }

    setFinalRequirement(req);
  }, [formData, pattern]);

  const validateRequirement = (text: string) => {
    const issues: ValidationIssue[] = [];
    const lowerText = text.toLowerCase();

    // 1. EARS Keywords check
    if (pattern === 'event_driven' && !lowerText.startsWith('quando')) {
      issues.push({
        message: 'Un requisito Event-driven dovrebbe iniziare con "Quando".',
        suggestion: 'Esempio: "Quando l\'utente preme il tasto INVIO, il sistema deve..."',
      });
    }
    if (pattern === 'state_driven' && !lowerText.startsWith('mentre')) {
      issues.push({
        message: 'Un requisito State-driven dovrebbe iniziare con "Mentre".',
        suggestion: 'Esempio: "Mentre il sistema è in modalità manutenzione, il sistema deve..."',
      });
    }
    if (pattern === 'unwanted' && (!lowerText.startsWith('se') || !lowerText.includes('allora'))) {
      issues.push({
        message: 'Un requisito Unwanted Behavior dovrebbe seguire la struttura "Se... allora...".',
        suggestion: 'Esempio: "Se la connessione fallisce, allora il sistema deve..."',
      });
    }
    if (pattern === 'optional' && !lowerText.startsWith('dove')) {
      issues.push({
        message: 'Un requisito Optional dovrebbe iniziare con "Dove".',
        suggestion: 'Esempio: "Dove è presente il sensore biometrico, il sistema deve..."',
      });
    }

    // 2. Modal Verbs
    if (!lowerText.includes('deve')) {
      issues.push({
        message: 'Manca il verbo modale normativo ("deve").',
        suggestion: 'In IREB, il verbo "deve" esprime un obbligo legale o formale. Usa sempre "deve" al posto di "farà" o "salva".',
      });
    }
    if (lowerText.includes('dovrebbe') || lowerText.includes('potrebbe') || lowerText.includes('può')) {
      issues.push({
        message: 'Evita modali ambigui come "dovrebbe", "potrebbe" o "può".',
        suggestion: 'Usa esclusivamente "deve". I modali deboli rendono il requisito non verificabile.',
      });
    }

    // 3. Ambiguity
    const ambiguityMap: Record<string, string> = {
      'veloce': 'Specifica il tempo massimo in millisecondi o secondi (es. "entro 2s").',
      'efficiente': 'Definisci metriche di consumo risorse o tempo di esecuzione.',
      'intuitivo': 'Specifica criteri di usabilità, come il numero massimo di click o tempo di apprendimento.',
      'facile': 'Usa criteri misurabili basati su test utente o standard ISO.',
      'spesso': 'Specifica una frequenza numerica esatta (es. "almeno 10 volte al minuto").',
      'qualche': 'Indica un range numerico preciso (es. "da 2 a 5").',
      'molto': 'Usa una soglia quantitativa.',
      'poco': 'Usa un limite numerico inferiore.',
      'supportare': 'Usa verbi d\'azione più precisi come "visualizzare", "calcolare", "memorizzare".'
    };

    Object.keys(ambiguityMap).forEach(term => {
      if (lowerText.includes(term)) {
        issues.push({
          message: `Termine ambiguo rilevato: "${term}".`,
          suggestion: ambiguityMap[term],
        });
      }
    });

    // 4. Atomicity
    const conjunctions = [' e ', ' o ', ' inoltre ', ' contemporaneamente '];
    conjunctions.forEach(conj => {
      if (lowerText.includes(conj)) {
        issues.push({
          message: 'Il requisito potrebbe contenere più intenti (mancanza di atomicità).',
          suggestion: 'Spezza il requisito in due o più requisiti atomici, ciascuno con una sola azione principale.',
        });
      }
    });

    let status: ValidationResult['status'] = 'conforme';
    if (issues.length > 2) status = 'non_conforme';
    else if (issues.length > 0) status = 'migliorabile';

    setValidation({ status, issues });
    
    if (status === 'conforme') {
      addPoints(15);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const clearForm = () => {
    setFormData(INITIAL_DATA);
    setValidation(null);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-12 pb-20">
      <header className="max-w-3xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 bg-stone-900 text-white rounded-2xl flex items-center justify-center">
            <Zap size={24} />
          </div>
          <div>
            <h1 className="text-4xl font-black tracking-tight">EARS Sandbox</h1>
            <p className="text-stone-500 font-medium">Easy Approach to Requirements Syntax</p>
          </div>
        </div>
        <p className="text-stone-500 text-lg leading-relaxed">
          Sperimenta la notazione EARS per ridurre l'ambiguità e migliorare la leggibilità dei requisiti nel linguaggio naturale.
        </p>
      </header>

      {/* Pattern Selection */}
      <section className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {EARS_PATTERNS.map((p) => {
          const Icon = p.icon;
          const isActive = pattern === p.id;
          return (
            <button
              key={p.id}
              onClick={() => {
                setPattern(p.id as EarsPattern);
                setValidation(null);
              }}
              className={cn(
                "p-6 rounded-[2rem] border-2 text-left transition-all group",
                isActive 
                  ? "bg-white border-stone-900 shadow-xl shadow-stone-900/5 -translate-y-1" 
                  : "bg-stone-50 border-stone-200 hover:border-stone-400 hover:bg-white"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-colors",
                isActive ? "bg-stone-900 text-white" : "bg-stone-200 text-stone-500 group-hover:bg-stone-300"
              )}>
                <Icon size={20} />
              </div>
              <h3 className="font-bold mb-1">{p.name}</h3>
              <p className="text-[10px] text-stone-500 leading-tight uppercase font-black tracking-wider opacity-60">
                {p.desc}
              </p>
            </button>
          );
        })}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Editor Section */}
        <section className="lg:col-span-7 space-y-8">
          <div className="p-10 bg-white rounded-[2.5rem] border border-stone-200 shadow-sm space-y-8">
            <div className="flex items-center justify-between pb-6 border-border/50">
              <div className="space-y-1">
                <h2 className="text-2xl font-black flex items-center gap-2">
                  <PenTool size={24} className="text-stone-900" />
                  Costruttore di Requisiti
                </h2>
                <p className="text-stone-400 text-sm">Template: <span className="font-bold text-stone-600 uppercase">{pattern.replace('_', ' ')}</span></p>
              </div>
              <button 
                onClick={clearForm} 
                className="w-10 h-10 flex items-center justify-center text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-all"
                title="Svuota tutto"
              >
                <Trash2 size={20} />
              </button>
            </div>

            <div className="space-y-6">
              {/* Context Fields based on Pattern */}
              {(pattern === 'event_driven' || pattern === 'unwanted') && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-stone-400 uppercase tracking-widest ml-1">
                    {pattern === 'unwanted' ? 'Evento/Errore (trigger)' : 'Evento (Quando...)'}
                  </label>
                  <input
                    name="trigger"
                    value={formData.trigger}
                    onChange={handleInputChange}
                    placeholder={pattern === 'unwanted' ? "es. la connessione fallisce" : "es. l'utente preme 'Salva'"}
                    className="w-full px-5 py-4 bg-stone-50 border border-stone-200 rounded-2xl focus:ring-4 focus:ring-stone-900/5 focus:border-stone-900 outline-none transition-all font-medium"
                  />
                </div>
              )}

              {(pattern === 'state_driven' || pattern === 'optional') && (
                <div className="space-y-2">
                  <label className="text-xs font-bold text-stone-400 uppercase tracking-widest ml-1">
                    {pattern === 'optional' ? 'Opzione/Funzionalità (Dove...)' : 'Stato/Precondizione (Mentre...)'}
                  </label>
                  <input
                    name="precondition"
                    value={formData.precondition}
                    onChange={handleInputChange}
                    placeholder={pattern === 'optional' ? "es. è disponibile il modulo GPS" : "es. il sistema è in modalità manutenzione"}
                    className="w-full px-5 py-4 bg-stone-50 border border-stone-200 rounded-2xl focus:ring-4 focus:ring-stone-900/5 focus:border-stone-900 outline-none transition-all font-medium"
                  />
                </div>
              )}

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-stone-400 uppercase tracking-widest ml-1">Sistema</label>
                  <input
                    name="system"
                    value={formData.system}
                    onChange={handleInputChange}
                    placeholder="es. l'App Mobile"
                    className="w-full px-5 py-4 bg-stone-50 border border-stone-200 rounded-2xl focus:ring-4 focus:ring-stone-900/5 focus:border-stone-900 outline-none transition-all font-medium"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-stone-400 uppercase tracking-widest ml-1">Risposta (deve...)</label>
                  <input
                    name="response"
                    value={formData.response}
                    onChange={handleInputChange}
                    placeholder="es. mostrare un messaggio d'errore"
                    className="w-full px-5 py-4 bg-stone-50 border border-stone-200 rounded-2xl focus:ring-4 focus:ring-stone-900/5 focus:border-stone-900 outline-none transition-all font-medium"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="p-10 bg-stone-900 text-white rounded-[2.5rem] shadow-2xl relative overflow-hidden group">
            {/* Background pattern */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-20 -mt-20 blur-3xl group-hover:bg-white/10 transition-colors" />
            
            <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-stone-500 flex items-center gap-2">
                  <Sliders size={14} /> Output Requisito
                </h3>
                <button
                  onClick={() => navigator.clipboard.writeText(finalRequirement)}
                  className="w-10 h-10 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-xl transition-all"
                  title="Copia"
                >
                  <Copy size={18} />
                </button>
              </div>
              <p className="text-2xl font-bold leading-tight min-h-[4rem] text-stone-50">
                {finalRequirement || <span className="text-stone-700 italic">Compila i campi sopra...</span>}
              </p>
              {finalRequirement && (
                <button
                  onClick={() => validateRequirement(finalRequirement)}
                  className="w-full mt-4 py-5 bg-white text-stone-900 hover:bg-stone-100 rounded-2xl font-black transition-all flex items-center justify-center gap-3 shadow-xl"
                >
                  <Zap size={20} fill="currentColor" />
                  Analizza Conformità EARS
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Validation Section */}
        <section className="lg:col-span-5 space-y-8">
          <AnimatePresence mode="wait">
            {!validation ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="h-full flex flex-col items-center justify-center p-12 text-center bg-stone-50 border-2 border-dashed border-stone-200 rounded-[2.5rem] min-h-[500px]"
              >
                <div className="w-20 h-20 bg-stone-100 text-stone-300 rounded-[2rem] flex items-center justify-center mb-6">
                  <Eye size={40} />
                </div>
                <h3 className="text-2xl font-black text-stone-900 mb-2">In Attesa di Analisi</h3>
                <p className="text-stone-500 font-medium max-w-xs mx-auto">
                  Utilizza l'editor per costruire il tuo requisito. La validazione verificherà la struttura EARS e la qualità IREB.
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6 h-full"
              >
                <div className={cn(
                  "p-10 rounded-[2.5rem] border shadow-2xl relative overflow-hidden h-full",
                  validation.status === 'conforme' ? "bg-emerald-50 border-emerald-200" :
                  validation.status === 'migliorabile' ? "bg-amber-50 border-amber-200" :
                  "bg-rose-50 border-rose-200"
                )}>
                  <div className="flex items-center gap-5 mb-10">
                    <div className={cn(
                      "w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-lg",
                      validation.status === 'conforme' ? "bg-emerald-500 shadow-emerald-500/20" :
                      validation.status === 'migliorabile' ? "bg-amber-500 shadow-amber-500/20" :
                      "bg-rose-500 shadow-rose-500/20"
                    )}>
                      {validation.status === 'conforme' ? <CheckCircle size={32} /> :
                       validation.status === 'migliorabile' ? <AlertTriangle size={32} /> :
                       <XCircle size={32} />}
                    </div>
                    <div>
                      <p className="text-[10px] text-stone-500 font-black uppercase tracking-widest mb-1 opacity-60">Report di Qualità</p>
                      <h3 className="text-3xl font-black uppercase tracking-tight leading-none">
                        {validation.status.replace('_', ' ')}
                      </h3>
                    </div>
                  </div>

                  {validation.issues.length > 0 ? (
                    <div className="space-y-4 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                      <p className="font-bold text-stone-800 flex items-center gap-2">
                        <AlertTriangle size={16} className="text-amber-500" />
                        Punti di attenzione:
                      </p>
                      <ul className="space-y-4">
                        {validation.issues.map((issue, i) => (
                          <li key={i} className="flex flex-col gap-2 bg-white/40 backdrop-blur-sm p-4 rounded-2xl border border-white/50 text-stone-700">
                            <div className="flex gap-3">
                              <span className="w-1.5 h-1.5 rounded-full bg-stone-300 mt-2 flex-shrink-0" />
                              <span className="text-sm font-bold leading-relaxed">{issue.message}</span>
                            </div>
                            <div className="ml-4.5 p-3 bg-amber-500/10 rounded-xl border border-amber-500/20">
                              <p className="text-xs text-amber-900 font-medium leading-relaxed">
                                <span className="font-bold">Suggerimento:</span> {issue.suggestion}
                              </p>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : (
                    <div className="p-8 bg-emerald-500/5 rounded-3xl border border-emerald-200/50">
                      <p className="text-emerald-700 font-bold text-lg leading-relaxed">
                        Ottimo lavoro! Il requisito è perfettamente allineato alla sintassi EARS richiesta e ai criteri di qualità IREB.
                      </p>
                    </div>
                  )}

                  {/* EARS Education Tip */}
                  <div className="mt-12 p-6 bg-white/60 rounded-3xl border border-white space-y-4">
                    <h4 className="font-bold text-stone-900 flex items-center gap-2 text-sm uppercase tracking-wider">
                      <Info size={16} className="text-blue-500" />
                      Tip IREB/EARS
                    </h4>
                    <p className="text-xs text-stone-500 leading-relaxed font-medium">
                      {pattern === 'ubiquitous' && "Gli Ubiquitous sono per funzioni sempre attive. Se c'è una condizione temporale, usa State-driven."}
                      {pattern === 'event_driven' && "Quando <evento> deve essere un trigger istantaneo. Assicurati che l'evento sia osservabile."}
                      {pattern === 'state_driven' && "Mentre <stato> definisce una condizione stabile. Il sistema risponde diversamente durante questo periodo."}
                      {pattern === 'unwanted' && "Usa Se... allora... per separare la logica di errore dalla logica di business principale."}
                      {pattern === 'optional' && "Dove... indica che il requisito si applica solo se una specifica caratteristica è presente nel sistema."}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </div>
    </div>
  );
}
