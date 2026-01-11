
export interface Question {
  id: number;
  text: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  questions: Question[];
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export enum AppState {
  WELCOME = 'welcome',
  QUIZ_LIST = 'quiz_list',
  QUIZ_ACTIVE = 'quiz_active',
  CHAT = 'chat'
}
