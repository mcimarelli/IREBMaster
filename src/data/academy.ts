export interface AcademyUnit {
  id: string;
  title: string;
  description: string;
  audioUrl?: string;
  slideUrl?: string;
  infographicUrl?: string;
  checklist: string[];
  quiz?: {
    question: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
  }[];
}

export interface AcademyModule {
  id: string;
  title: string;
  units: AcademyUnit[];
}

export const ACADEMY_DATA: AcademyModule[] = [
  {
    id: 'm1',
    title: 'Principi fondamentali dell\'ingegneria dei requisiti',
    units: [
      {
        id: 'u1-1',
        title: 'I 9 Principi della RE',
        description: 'Scopri i pilastri fondamentali che guidano ogni attività di Ingegneria dei Requisiti.',
        audioUrl: 'https://drive.google.com/file/d/1_mxmhgf0_nsKrRr1YZDEn7pPkpqiJwIj/view?usp=sharing',
        slideUrl: 'https://drive.google.com/file/d/1G9InKIfeS_-nrhp_5mGTE3v1rNrdpoaF/view?usp=sharing',
        infographicUrl: 'https://drive.google.com/file/d/1Vr9divVOyCFSqqKtqAuMhJFRtF_sgcnK/view?usp=sharing',
        checklist: [
          'Orientamento al valore',
          'Stakeholder e contesto',
          'Comprensione condivisa',
          'Iterazione'
        ]
      }
    ]
  },
  {
    id: 'm2',
    title: 'Prodotti di lavoro e pratiche di documentazione',
    units: [
      {
        id: 'u2-1',
        title: 'Documentazione e Work Products',
        description: 'Approfondisci come documentare i requisiti e quali sono i principali prodotti di lavoro.',
        audioUrl: 'https://drive.google.com/file/d/1m1Y9OaE1XIMEZ9JxbRfZEG0Bn-u_0Tgg/view?usp=sharing',
        slideUrl: 'https://drive.google.com/file/d/1DP2FhppeuDqZ2IrhdhZemICf9tTWnIVT/view?usp=sharing',
        infographicUrl: 'https://drive.google.com/file/d/1vPs71Oh68dVVY1WaefAhRR89JOJLpKxb/view?usp=sharing',
        checklist: [
          'Tipi di prodotti di lavoro',
          'Criteri di qualità della documentazione',
          'Linguaggio naturale e modelli'
        ]
      }
    ]
  },
  {
    id: 'm3',
    title: 'Pratiche per l\'elaborazione dei requisiti',
    units: [
      {
        id: 'u3-1',
        title: 'Elaborazione dei Requisiti',
        description: 'Tecniche e pratiche per estrarre e analizzare i requisiti in modo efficace.',
        audioUrl: 'https://drive.google.com/file/d/16VPumiihX7t0pHq0S-1IMxHGs8AwkS3r/view?usp=sharing',
        slideUrl: 'https://drive.google.com/file/d/1P6fJw27pF3D9Z3JUUVxfb7bOde_sodA-/view?usp=sharing',
        infographicUrl: 'https://drive.google.com/file/d/1wL2mJX6ONpIU3TkUQWlnVAAV6dRKSHkE/view?usp=sharing',
        checklist: [
          'Fonti dei requisiti',
          'Tecniche di elicitazione',
          'Analisi e negoziazione'
        ]
      }
    ]
  },
  {
    id: 'm4',
    title: 'Processo e struttura di lavoro',
    units: [
      {
        id: 'u4-1',
        title: 'Strutturare il Processo RE',
        description: 'Come organizzare il flusso di lavoro dell\'Ingegneria dei Requisiti nel ciclo di vita del software.',
        audioUrl: 'https://drive.google.com/file/d/115-nsVfUKtQQZCMooAXULanNnOUhQ_QN/view?usp=sharing',
        slideUrl: 'https://drive.google.com/file/d/1dygiqkRzTBwoR-hW3PENrgInpvpaf6jH/view?usp=sharing',
        infographicUrl: 'https://drive.google.com/file/d/1iB_P7hfooSWNq_SKkQDKV7cTjGoWI40A/view?usp=sharing',
        checklist: [
          'Configurazioni del processo',
          'Fattori di influenza',
          'Integrazione con processi agili'
        ]
      }
    ]
  },
  {
    id: 'm5',
    title: 'Pratiche di gestione dei requisiti',
    units: [
      {
        id: 'u5-1',
        title: 'Gestione e Tracciabilità',
        description: 'Mantenere il controllo dei requisiti durante l\'intero ciclo di vita del progetto.',
        audioUrl: 'https://drive.google.com/file/d/1F1KgzjZ7tgK4Hbw2Al1rJuNuA8NPOnkp/view?usp=sharing',
        slideUrl: 'https://drive.google.com/file/d/1vVe2zX7l5XGTy4FJ6W5-Y157HAL6_S05/view?usp=sharing',
        infographicUrl: 'https://drive.google.com/file/d/10-IMjRYN1GIyJEmEsH7WCgbqK5LLN9UG/view?usp=sharing',
        checklist: [
          'Gestione delle modifiche',
          'Tracciabilità dei requisiti',
          'Reporting e monitoraggio'
        ]
      }
    ]
  },
  {
    id: 'm6',
    title: 'Strumenti nell\'ingegneria dei requisiti',
    units: [
      {
        id: 'u6-1',
        title: 'Tools e Tecnologie',
        description: 'Panoramica degli strumenti software a supporto delle attività di RE.',
        audioUrl: 'https://drive.google.com/file/d/1B3i9tiOxLyDYpIYqkKw1m1JhZaSUwdaC/view?usp=sharing',
        slideUrl: 'https://drive.google.com/file/d/1fIZBxZRrItO0UZDnAQAaWyZqO6DWJENr/view?usp=sharing',
        infographicUrl: 'https://drive.google.com/file/d/1K0sk2Pqa7WnUrQm9kwAo4_4R7SNdTzGP/view?usp=sharing',
        checklist: [
          'Criteri di selezione degli strumenti',
          'Tipi di tool (Gestione, Modellazione)',
          'Introduzione di un tool in azienda'
        ]
      }
    ]
  },
  {
    id: 'm_quiz',
    title: 'Valutazione Finale',
    units: [
      {
        id: 'uq-1',
        title: 'Test di Certificazione Completo',
        description: 'Verifica le tue conoscenze su tutti i 6 capitoli del Syllabus IREB.',
        checklist: [
          'Rispondi correttamente all\'80% delle domande',
          'Tempo stimato: 15 minuti'
        ],
        quiz: [
          {
            question: "Qual è il secondo dei 9 principi fondamentali dell'IREB?",
            options: [
              "Stakeholder e Contesto",
              "Orientamento al Valore",
              "Iterazione",
              "Comprensione Condivisa"
            ],
            correctAnswer: 0,
            explanation: "Il secondo principio riguarda gli stakeholder e il loro contesto, poiché i requisiti non arrivano dal nulla ma dalle persone coinvolte."
          },
          {
            question: "Quale tra questi è un tipico 'Work Product' nell'Ingegneria dei Requisiti?",
            options: [
              "Manuale d'uso",
              "Codice Sorgente",
              "Specifica dei Requisiti di Sistema",
              "Piano di Marketing"
            ],
            correctAnswer: 2,
            explanation: "La Specifica dei Requisiti di Sistema (SRS) è il prodotto di lavoro centrale che documenta le necessità del sistema."
          }
        ]
      }
    ]
  }
];
