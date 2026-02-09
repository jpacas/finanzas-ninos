export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  answerIndex: number;
  explain: string;
};

export type Quiz = {
  id: string;
  title: string;
  lessonId: string;
  questions: QuizQuestion[];
};

export const quizzes: Quiz[] = [
  {
    id: 'quiz-needs-vs-wants',
    title: 'Quiz: Necesidades vs. Deseos',
    lessonId: 'needs-vs-wants',
    questions: [
      {
        id: 'q1',
        question: '¿Cuál es una necesidad?',
        options: ['Un helado', 'Un cuaderno para la escuela', 'Un videojuego'],
        answerIndex: 1,
        explain: 'El cuaderno ayuda a aprender. El helado y el videojuego pueden esperar.'
      },
      {
        id: 'q2',
        question: 'Si compras un juguete hoy y ya no tienes monedas para tu merienda, ¿qué pasó?',
        options: ['Elegiste y renunciaste a otra cosa', 'Ganaste monedas', 'No importa'],
        answerIndex: 0,
        explain: 'A veces elegir una cosa significa no poder comprar otra.'
      }
    ]
  }
];
