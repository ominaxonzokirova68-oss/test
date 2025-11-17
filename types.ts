
export enum QuestionType {
  SINGLE = 'single',
  MULTIPLE = 'multiple',
  OPEN = 'open',
}

export interface Question {
  id: string;
  type: QuestionType;
  question: string;
  options: string[];
  correct: string[];
}

export interface Test {
  id: string;
  name: string;
  questions: Question[];
  createdAt: number;
}

export interface StudentAnswer {
  id: string;
  testId: string;
  studentName: string;
  answers: {
    [questionId: string]: string | string[];
  };
  submittedAt: number;
}

export interface Result {
    studentName: string;
    correctCount: number;
    totalQuestions: number;
    percentage: string;
    submittedAt: number;
}
