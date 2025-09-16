export interface Student {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  totalQuizzes: number;
  averageScore: number;
  lastActive: string;
  joinedDate: string;
  status: 'active' | 'inactive';
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  questions: Question[];
  duration: number; // in minutes
  totalPoints: number;
  attempts: number;
  averageScore: number;
  createdAt: string;
  updatedAt: string;
  status: 'draft' | 'published' | 'archived';
}

export interface Question {
  id: string;
  type: 'multiple-choice' | 'true-false' | 'short-answer';
  question: string;
  options?: string[];
  correctAnswer: string | string[];
  points: number;
  explanation?: string;
}

export interface QuizAttempt {
  id: string;
  studentId: string;
  quizId: string;
  score: number;
  totalPoints: number;
  percentage: number;
  answers: Answer[];
  startTime: string;
  endTime: string;
  timeSpent: number; // in seconds
}

export interface Answer {
  questionId: string;
  answer: string | string[];
  isCorrect: boolean;
  pointsEarned: number;
}

export interface LeaderboardEntry {
  studentId: string;
  studentName: string;
  avatar?: string;
  totalPoints: number;
  averageScore: number;
  completedQuizzes: number;
  rank: number;
}