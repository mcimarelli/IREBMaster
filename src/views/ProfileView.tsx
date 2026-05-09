import { motion } from 'motion/react';
import { Trophy, Star, Zap, CheckCircle, Shield, GraduationCap, Search, Zap as ZapIcon } from 'lucide-react';
import { useStore, Badge } from '../store/useStore';
import { cn } from '../lib/utils';

const ICON_MAP: Record<string, any> = {
  Zap: ZapIcon,
  Search: Search,
  CheckCircle: CheckCircle,
  Shield: Shield,
  GraduationCap: GraduationCap,
};

export function ProfileView() {
  const { points, streak, badges, completedUnits } = useStore();

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      {/* Profile Header */}
      <section className="flex flex-col md:flex-row items-center gap-8 p-8 bg-white rounded-3xl border border-stone-200 shadow-sm">
        <div className="w-32 h-32 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 border-4 border-emerald-50">
          <Trophy size={64} />
        </div>
        <div className="flex-1 text-center md:text-left">
          <h1 className="text-3xl font-black mb-2">Praticante IREB</h1>
          <p className="text-stone-500 mb-6">Apprendista Ingegneria dei Requisiti</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4">
            <div className="px-4 py-2 bg-amber-50 text-amber-700 rounded-xl border border-amber-100 flex items-center gap-2">
              <Star size={18} />
              <span className="font-bold">{points} Punti Totali</span>
            </div>
            <div className="px-4 py-2 bg-orange-50 text-orange-700 rounded-xl border border-orange-100 flex items-center gap-2">
              <Zap size={18} />
              <span className="font-bold">{streak} Giorni di Streak</span>
            </div>
            <div className="px-4 py-2 bg-blue-50 text-blue-700 rounded-xl border border-blue-100 flex items-center gap-2">
              <CheckCircle size={18} />
              <span className="font-bold">{completedUnits.length} Unità Completate</span>
            </div>
          </div>
        </div>
      </section>

      {/* Badges Grid */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold">Traguardi & Badge</h2>
          <span className="text-sm font-bold text-stone-400 uppercase tracking-widest">
            {badges.filter(b => b.unlocked).length} / {badges.length} SBLOCCATI
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {badges.map((badge, i) => {
            const Icon = ICON_MAP[badge.icon] || Trophy;
            return (
              <motion.div
                key={badge.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.05 }}
                className={cn(
                  "relative p-6 rounded-3xl border transition-all",
                  badge.unlocked
                    ? "bg-white border-emerald-200 shadow-lg shadow-emerald-500/5"
                    : "bg-stone-50 border-stone-200 grayscale opacity-60"
                )}
              >
                {!badge.unlocked && (
                  <div className="absolute inset-0 flex items-center justify-center z-10">
                    <div className="px-3 py-1 bg-stone-200 text-stone-500 rounded-full text-[10px] font-bold uppercase tracking-widest">
                      Bloccato: {badge.threshold} pti
                    </div>
                  </div>
                )}
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center mb-4",
                  badge.unlocked ? "bg-emerald-100 text-emerald-600" : "bg-stone-200 text-stone-400"
                )}>
                  <Icon size={24} />
                </div>
                <h3 className="font-bold text-lg mb-1">{badge.name}</h3>
                <p className="text-sm text-stone-500">{badge.description}</p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Progress Timeline */}
      <section className="p-8 bg-stone-900 text-white rounded-3xl">
        <h2 className="text-2xl font-bold mb-8">Percorso di Apprendimento</h2>
        <div className="space-y-8">
          <div className="relative">
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-white/10" />
            <div className="space-y-8">
              <div className="relative pl-12">
                <div className="absolute left-2.5 top-1.5 w-3.5 h-3.5 bg-emerald-500 rounded-full ring-4 ring-emerald-500/20" />
                <h4 className="font-bold text-emerald-400">Fondamenta Iniziate</h4>
                <p className="text-stone-400 text-sm">Ti sei unito all'academy IREB Master.</p>
              </div>
              {completedUnits.length > 0 && (
                <div className="relative pl-12">
                  <div className="absolute left-2.5 top-1.5 w-3.5 h-3.5 bg-blue-500 rounded-full ring-4 ring-blue-500/20" />
                  <h4 className="font-bold text-blue-400">Prima Unità Completata</h4>
                  <p className="text-stone-400 text-sm">Hai fatto il tuo primo passo nella RE professionale.</p>
                </div>
              )}
              {points >= 500 && (
                <div className="relative pl-12">
                  <div className="absolute left-2.5 top-1.5 w-3.5 h-3.5 bg-amber-500 rounded-full ring-4 ring-amber-500/20" />
                  <h4 className="font-bold text-amber-400">Guardiano della Qualità</h4>
                  <p className="text-stone-400 text-sm">Raggiunto il traguardo dei 500 punti.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
