/* ==========================================================================
   Registru Extensibil de Materii (StudyHub)
   Pentru a adăuga o materie nouă ulterior:
   1. Creează js/data-<id>-flashcards.js și js/data-<id>-quiz.js
   2. Adaugă un obiect cu available: true în window.STUDY_SUBJECTS mai jos.
   ========================================================================== */

window.STUDY_SUBJECTS = [
  {
    id: "poo",
    code: "POO · C++",
    title: "Programare Orientată pe Obiecte",
    subtitle: "Arhitecturi de clase, SOLID, polimorfism dinamic (VTABLE/VPTR), Rule of 3, supradefinirea operatorilor și tratarea excepțiilor — bazat integral pe Test v1, Test v2 și Cursurile 1–9.",
    instructor: "Cursuri 1–9 + Variantele v1 & v2",
    available: true,
    featured: true,
    flashcards: window.POO_FLASHCARDS || [],
    quiz: window.POO_QUIZ || []
  },
  {
    id: "sda",
    code: "SDA",
    title: "Structuri de Date și Algoritmi",
    subtitle: "Liste înlănțuite, stive, cozi, arbori echilibrați, grafuri și analiza complexității.",
    available: false,
    featured: false,
    flashcards: [],
    quiz: []
  },
  {
    id: "so",
    code: "SO",
    title: "Sisteme de Operare",
    subtitle: "Procese, thread-uri, sincronizare, gestiunea memoriei virtuale și sisteme de fișiere.",
    available: false,
    featured: false,
    flashcards: [],
    quiz: []
  },
  {
    id: "bd",
    code: "BD",
    title: "Baze de Date",
    subtitle: "Modelul relațional, algebră relațională, normalizare, SQL avansat și tranzacții ACID.",
    available: false,
    featured: false,
    flashcards: [],
    quiz: []
  }
];
