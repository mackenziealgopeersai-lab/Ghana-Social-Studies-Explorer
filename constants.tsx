
import { Quiz } from './types';

export const SOCIAL_STUDIES_QUIZZES: Quiz[] = [
  {
    id: 'ghana-history',
    title: 'Independence Heroes',
    description: 'Learn about the brave people who made Ghana free!',
    questions: [
      {
        id: 1,
        text: "Who was the first President of Ghana?",
        options: ["Dr. J.B. Danquah", "Dr. Kwame Nkrumah", "Edward Akufo-Addo", "Kofi Annan"],
        correctAnswer: 1,
        explanation: "Dr. Kwame Nkrumah led Ghana to independence on March 6, 1957!"
      },
      {
        id: 2,
        text: "In which year did Ghana become independent?",
        options: ["1950", "1962", "1957", "1960"],
        correctAnswer: 2,
        explanation: "Ghana gained independence from British rule in 1957."
      }
    ]
  },
  {
    id: 'ghana-geography',
    title: 'Our Beautiful Land',
    description: 'Mountains, rivers, and our neighbors!',
    questions: [
      {
        id: 1,
        text: "What is the largest man-made lake in the world found in Ghana?",
        options: ["Lake Bosomtwe", "Lake Volta", "Lake Victoria", "Lake Chad"],
        correctAnswer: 1,
        explanation: "Lake Volta is huge and helps provide electricity for Ghana!"
      },
      {
        id: 2,
        text: "Which country is to the North of Ghana?",
        options: ["Togo", "Ivory Coast", "Burkina Faso", "Benin"],
        correctAnswer: 2,
        explanation: "Burkina Faso is our friendly neighbor to the North."
      }
    ]
  },
  {
    id: 'ghana-culture',
    title: 'Festivals & Traditions',
    description: 'How we celebrate our heritage.',
    questions: [
      {
        id: 1,
        text: "The Homowo festival is celebrated by which ethnic group?",
        options: ["Akan", "Ga", "Ewe", "Dagomba"],
        correctAnswer: 1,
        explanation: "The Ga people celebrate Homowo to 'hoot at hunger'!"
      },
      {
        id: 2,
        text: "What is the traditional cloth of Ghana known worldwide?",
        options: ["Batik", "Kente", "Lace", "Denim"],
        correctAnswer: 1,
        explanation: "Kente is our beautiful hand-woven cloth with bright colors!"
      }
    ]
  }
];
