export type NoteColor =
  | 'default'
  | 'coral'
  | 'amber'
  | 'sage'
  | 'sky'
  | 'lavender';

export interface Note {
  id: string;
  title: string;
  content: string;
  color: NoteColor;
  pinned: boolean;
  archived: boolean;
  updatedAt: string;
}

export interface User {
  name: string;
  email: string;
  initials: string;
}

export type AppRoute = 'login' | 'register' | 'notes' | 'archive';
