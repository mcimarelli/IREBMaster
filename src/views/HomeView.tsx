import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { BookOpen, PenTool, Dumbbell, Trophy, ArrowRight, Zap, CheckCircle, Star } from 'lucide-react';
import { useStore } from '../store/useStore';
import { cn } from '../lib/utils';

export function HomeView() {
  const { points, completedUnits } = useStore();

  const features = [
    {
      title: 'Academy',
      desc: 'Padroneggia i concetti IREB Foundation attraverso moduli strutturati.',
      icon: BookOpen,
      color: 'bg-blue-500',
      path: '/academy'
    },
    {
      title: 'Sandbox',
      desc: 'Scrivi e valida i requisiti utilizzando template professionali.',
      icon: PenTool,
      color: 'bg-emerald-500',
      path: '/sandbox'
    },
    {
      title: 'Allenamento',
      desc: 'Esercitati con casi reali e migliora le tue abilità.',
      icon: Dumbbell,
      color: 'bg-purple-500',
      path: '/training'
    },
    {
      title: 'Profilo',
      desc: 'Monitora i tuoi progressi, i punti e sblocca badge speciali.',
      icon: Trophy,
      color: 'bg-amber-500',
      path: '/profile'
    }
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-stone-900 text-white p-8 md:p-16">
        <div className="relative z-10 max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-bold uppercase tracking-widest mb-6">
              <Zap size={14} />
              <span>Academy Offline-First</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6 leading-tight">
              Domina l'Arte dell' <span className="text-emerald-400">Ingegneria</span> dei Requisiti
            </h1>
            <p className="text-stone-400 text-lg mb-8 leading-relaxed">
              Diventa un professionista certificato IREB. Impara, pratica e valida i requisiti interamente offline.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link
                to="/academy"
                className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition-all flex items-center gap-2 shadow-lg shadow-emerald-600/20"
              >
                Inizia a Imparare <ArrowRight size={18} />
              </Link>
              <Link
                to="/sandbox"
                className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-xl font-bold transition-all border border-white/10"
              >
                Prova la Sandbox
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-emerald-500 rounded-full blur-[120px]" />
        </div>
      </section>

      {/* Stats Quick View */}
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 bg-white rounded-2xl border border-stone-200 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-xl flex items-center justify-center">
              <Star size={24} />
            </div>
            <div>
              <p className="text-xs text-stone-500 uppercase font-bold tracking-wider">Punti Totali</p>
              <p className="text-2xl font-black text-stone-900">{points}</p>
            </div>
          </div>
          <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden">
            <div className="bg-amber-500 h-full" style={{ width: `${Math.min((points / 1000) * 100, 100)}%` }} />
          </div>
          <p className="text-[10px] text-stone-400 mt-2 text-right font-bold">PROSSIMO LIVELLO: 1000 PTI</p>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-stone-200 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center">
              <BookOpen size={24} />
            </div>
            <div>
              <p className="text-xs text-stone-500 uppercase font-bold tracking-wider">Unità Completate</p>
              <p className="text-2xl font-black text-stone-900">{completedUnits.length}</p>
            </div>
          </div>
          <div className="w-full bg-stone-100 h-2 rounded-full overflow-hidden">
            <div className="bg-blue-500 h-full" style={{ width: `${(completedUnits.length / 10) * 100}%` }} />
          </div>
          <p className="text-[10px] text-stone-400 mt-2 text-right font-bold">OBIETTIVO: 10 UNITÀ</p>
        </div>

        <div className="p-6 bg-white rounded-2xl border border-stone-200 shadow-sm">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-xl flex items-center justify-center">
              <CheckCircle size={24} />
            </div>
            <div>
              <p className="text-xs text-stone-500 uppercase font-bold tracking-wider">Stato</p>
              <p className="text-2xl font-black text-stone-900">Attivo</p>
            </div>
          </div>
          <p className="text-sm text-stone-600">Stai andando alla grande! Mantieni la streak giornaliera per guadagnare punti bonus.</p>
        </div>
      </section>

      {/* Grid Menu */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {features.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Link
              to={f.path}
              className="group block p-8 bg-white rounded-3xl border border-stone-200 hover:border-emerald-500 hover:shadow-xl hover:shadow-emerald-500/5 transition-all h-full"
            >
              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform", f.color)}>
                <f.icon size={28} />
              </div>
              <h3 className="text-xl font-bold mb-2 group-hover:text-emerald-600 transition-colors">{f.title}</h3>
              <p className="text-stone-500 leading-relaxed">{f.desc}</p>
            </Link>
          </motion.div>
        ))}
      </section>
    </div>
  );
}
