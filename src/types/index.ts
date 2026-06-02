// =============================================
// Tipos globais da aplicação DSestudos
// =============================================

export type Screen =
  | 'login'
  | 'register'
  | 'forgot-password'
  | 'dashboard'
  | 'profile'
  | 'support';

export interface User {
  id: string;
  name: string;
  email: string;
  bio: string;
  avatarUrl?: string;
}

export interface Subject {
  id: string;
  name: string;
  difficulty: 'easy' | 'medium' | 'hard';
  description: string;
  topics: Topic[];
  createdAt: Date;
}

export interface Topic {
  id: string;
  title: string;
  done: boolean;
  createdAt: Date;
}

export type SortOption = 'az' | 'za' | 'newest' | 'oldest';
