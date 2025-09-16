import { Student, Quiz, QuizAttempt, LeaderboardEntry } from '../types';

// Mock Students Data
export const mockStudents: Student[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    email: 'alice.johnson@email.com',
    totalQuizzes: 12,
    averageScore: 88.5,
    lastActive: '2024-01-15T10:30:00Z',
    joinedDate: '2023-09-01T00:00:00Z',
    status: 'active'
  },
  {
    id: '2',
    name: 'Bob Smith',
    email: 'bob.smith@email.com',
    totalQuizzes: 10,
    averageScore: 92.3,
    lastActive: '2024-01-14T15:45:00Z',
    joinedDate: '2023-09-01T00:00:00Z',
    status: 'active'
  },
  {
    id: '3',
    name: 'Carol Davis',
    email: 'carol.davis@email.com',
    totalQuizzes: 8,
    averageScore: 76.8,
    lastActive: '2024-01-12T09:20:00Z',
    joinedDate: '2023-09-15T00:00:00Z',
    status: 'active'
  },
  {
    id: '4',
    name: 'David Wilson',
    email: 'david.wilson@email.com',
    totalQuizzes: 15,
    averageScore: 95.2,
    lastActive: '2024-01-15T14:10:00Z',
    joinedDate: '2023-08-20T00:00:00Z',
    status: 'active'
  },
  {
    id: '5',
    name: 'Eva Martinez',
    email: 'eva.martinez@email.com',
    totalQuizzes: 6,
    averageScore: 82.1,
    lastActive: '2024-01-10T11:30:00Z',
    joinedDate: '2023-10-01T00:00:00Z',
    status: 'inactive'
  }
];

// Mock Quizzes Data
export const mockQuizzes: Quiz[] = [
  {
    id: '1',
    title: 'JavaScript Fundamentals',
    description: 'Test your knowledge of JavaScript basics including variables, functions, and objects.',
    questions: [
      {
        id: '1',
        type: 'multiple-choice',
        question: 'What is the correct way to declare a variable in JavaScript?',
        options: ['var x = 5;', 'variable x = 5;', 'v x = 5;', 'declare x = 5;'],
        correctAnswer: 'var x = 5;',
        points: 10,
        explanation: 'In JavaScript, variables are declared using var, let, or const keywords.'
      }
    ],
    duration: 30,
    totalPoints: 100,
    attempts: 45,
    averageScore: 78.5,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-05T00:00:00Z',
    status: 'published'
  },
  {
    id: '2',
    title: 'React Hooks Deep Dive',
    description: 'Advanced quiz covering React hooks including useState, useEffect, and custom hooks.',
    questions: [],
    duration: 45,
    totalPoints: 150,
    attempts: 28,
    averageScore: 85.2,
    createdAt: '2024-01-08T00:00:00Z',
    updatedAt: '2024-01-10T00:00:00Z',
    status: 'published'
  },
  {
    id: '3',
    title: 'CSS Grid Layout',
    description: 'Master the CSS Grid system with practical examples and challenges.',
    questions: [],
    duration: 25,
    totalPoints: 80,
    attempts: 0,
    averageScore: 0,
    createdAt: '2024-01-14T00:00:00Z',
    updatedAt: '2024-01-14T00:00:00Z',
    status: 'draft'
  }
];

// Mock Leaderboard Data
export const mockLeaderboard: LeaderboardEntry[] = [
  {
    studentId: '4',
    studentName: 'David Wilson',
    totalPoints: 1428,
    averageScore: 95.2,
    completedQuizzes: 15,
    rank: 1
  },
  {
    studentId: '2',
    studentName: 'Bob Smith',
    totalPoints: 923,
    averageScore: 92.3,
    completedQuizzes: 10,
    rank: 2
  },
  {
    studentId: '1',
    studentName: 'Alice Johnson',
    totalPoints: 1062,
    averageScore: 88.5,
    completedQuizzes: 12,
    rank: 3
  },
  {
    studentId: '5',
    studentName: 'Eva Martinez',
    totalPoints: 492,
    averageScore: 82.1,
    completedQuizzes: 6,
    rank: 4
  },
  {
    studentId: '3',
    studentName: 'Carol Davis',
    totalPoints: 614,
    averageScore: 76.8,
    completedQuizzes: 8,
    rank: 5
  }
];

// Mock API functions - these can be easily replaced with actual API calls
export const studentAPI = {
  getAll: async (): Promise<Student[]> => {
    return new Promise(resolve => setTimeout(() => resolve(mockStudents), 500));
  },
  
  getById: async (id: string): Promise<Student | null> => {
    return new Promise(resolve => 
      setTimeout(() => resolve(mockStudents.find(s => s.id === id) || null), 300)
    );
  },
  
  update: async (id: string, student: Partial<Student>): Promise<Student> => {
    return new Promise(resolve => setTimeout(() => resolve({ ...mockStudents[0], ...student }), 500));
  }
};

export const quizAPI = {
  getAll: async (): Promise<Quiz[]> => {
    return new Promise(resolve => setTimeout(() => resolve(mockQuizzes), 500));
  },
  
  getById: async (id: string): Promise<Quiz | null> => {
    return new Promise(resolve => 
      setTimeout(() => resolve(mockQuizzes.find(q => q.id === id) || null), 300)
    );
  },
  
  create: async (quiz: Omit<Quiz, 'id' | 'createdAt' | 'updatedAt'>): Promise<Quiz> => {
    const newQuiz: Quiz = {
      ...quiz,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    return new Promise(resolve => setTimeout(() => resolve(newQuiz), 500));
  },
  
  update: async (id: string, quiz: Partial<Quiz>): Promise<Quiz> => {
    const updatedQuiz = { ...mockQuizzes[0], ...quiz, updatedAt: new Date().toISOString() };
    return new Promise(resolve => setTimeout(() => resolve(updatedQuiz), 500));
  },
  
  delete: async (id: string): Promise<boolean> => {
    return new Promise(resolve => setTimeout(() => resolve(true), 300));
  }
};

export const leaderboardAPI = {
  getLeaderboard: async (): Promise<LeaderboardEntry[]> => {
    return new Promise(resolve => setTimeout(() => resolve(mockLeaderboard), 500));
  }
};