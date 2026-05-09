export interface Exercise {
  id: string;
  type: 'correct' | 'classify' | 'find_error';
  content: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  points: number;
}

export const TRAINING_DATA: Exercise[] = [
  {
    id: 'ex1',
    type: 'classify',
    content: 'Il sistema deve rispondere all\'input dell\'utente entro 2 secondi.',
    options: ['Funzionale', 'Qualità (Non Funzionale)', 'Vincolo', 'Business'],
    correctAnswer: 'Qualità (Non Funzionale)',
    explanation: 'I requisiti di performance come il tempo di risposta sono requisiti di qualità.',
    points: 20
  },
  {
    id: 'ex2',
    type: 'find_error',
    content: 'Il sistema dovrebbe essere molto veloce e intuitivo per tutti gli utenti.',
    options: ['Ambiguità', 'Modale Errato', 'Non Verificabile', 'Requisiti Multipli'],
    correctAnswer: 'Ambiguità',
    explanation: '"Molto veloce" e "intuitivo" sono termini soggettivi e ambigui.',
    points: 30
  },
  {
    id: 'ex3',
    type: 'correct',
    content: 'L\'utente potrebbe forse vedere il report se vuole.',
    correctAnswer: 'Il sistema deve fornire all\'utente la possibilità di visualizzare il report.',
    explanation: 'Usa "deve" (shall) per i requisiti obbligatori ed evita modali deboli come "potrebbe forse".',
    points: 50
  }
];
