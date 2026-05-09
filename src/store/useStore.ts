import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  threshold: number;
}

interface UserState {
  points: number;
  streak: number;
  lastActive: string | null;
  completedUnits: string[];
  badges: Badge[];
  hasCompletedOnboarding: boolean;
  addPoints: (amount: number) => void;
  completeUnit: (unitId: string) => void;
  updateStreak: () => void;
  checkBadges: () => void;
  completeOnboarding: () => void;
}

const INITIAL_BADGES: Badge[] = [
  { id: '1', name: 'Scrittore Atomico', description: 'Scrivi 5 requisiti atomici', icon: 'Zap', unlocked: false, threshold: 50 },
  { id: '2', name: 'Cacciatore di Ambiguità', description: 'Trova 10 errori nei requisiti', icon: 'Search', unlocked: false, threshold: 100 },
  { id: '3', name: 'Maestro della Validazione', description: 'Valida 20 requisiti', icon: 'CheckCircle', unlocked: false, threshold: 200 },
  { id: '4', name: 'Guardiano della Qualità', description: 'Raggiungi 500 punti totali', icon: 'Shield', unlocked: false, threshold: 500 },
  { id: '5', name: 'Praticante IREB', description: 'Completa tutti i moduli dell\'Academy', icon: 'GraduationCap', unlocked: false, threshold: 1000 },
];

export const useStore = create<UserState>()(
  persist(
    (set, get) => ({
      points: 0,
      streak: 0,
      lastActive: null,
      completedUnits: [],
      badges: INITIAL_BADGES,
      hasCompletedOnboarding: false,

      addPoints: (amount) => {
        set((state) => ({ points: state.points + amount }));
        get().checkBadges();
      },

      completeUnit: (unitId) => {
        set((state) => {
          if (state.completedUnits.includes(unitId)) return state;
          return { completedUnits: [...state.completedUnits, unitId] };
        });
        get().addPoints(50);
      },

      updateStreak: () => {
        const today = new Date().toISOString().split('T')[0];
        const last = get().lastActive;
        if (last === today) return;

        set((state) => {
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayStr = yesterday.toISOString().split('T')[0];

          if (last === yesterdayStr) {
            return { streak: state.streak + 1, lastActive: today };
          } else {
            return { streak: 1, lastActive: today };
          }
        });
      },

      checkBadges: () => {
        set((state) => ({
          badges: state.badges.map((badge) => {
            if (!badge.unlocked && state.points >= badge.threshold) {
              return { ...badge, unlocked: true };
            }
            return badge;
          }),
        }));
      },

      completeOnboarding: () => {
        set({ hasCompletedOnboarding: true });
      },
    }),
    {
      name: 'ireb-master-storage-v2',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
