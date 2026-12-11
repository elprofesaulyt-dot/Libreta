import { supabase } from '../lib/supabase';
import type { Database } from '../types/database';
import type { Note, NoteColor } from '../types/note';

type NoteRow = Database['public']['Tables']['notes']['Row'];

const VALID_COLORS = new Set<NoteColor>([
  'default',
  'coral',
  'amber',
  'sage',
  'sky',
  'lavender',
]);

function toNoteColor(color: string): NoteColor {
  return VALID_COLORS.has(color as NoteColor)
    ? (color as NoteColor)
    : 'default';
}

export function formatNoteDate(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return '';

  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  if (diffMs >= 0 && diffMs < 60_000) {
    return 'Ahora';
  }

  const timeStr = date.toLocaleTimeString('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
  });

  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  const dayDiff = Math.round(
    (today.getTime() - target.getTime()) / (1000 * 60 * 60 * 24)
  );

  if (dayDiff === 0) return `Hoy, ${timeStr}`;
  if (dayDiff === 1) return `Ayer, ${timeStr}`;

  return date.toLocaleDateString('es-ES', {
    day: 'numeric',
    month: 'short',
  });
}

function mapRowToNote(row: NoteRow): Note {
  return {
    id: row.id,
    title: row.title || 'Sin título',
    content: row.content,
    color: toNoteColor(row.color),
    pinned: row.pinned,
    archived: row.archived,
    updatedAt: formatNoteDate(row.updated_at),
  };
}

export async function fetchNotes(): Promise<Note[]> {
  const { data, error } = await supabase
    .from('notes')
    .select('*')
    .order('pinned', { ascending: false })
    .order('updated_at', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []).map(mapRowToNote);
}

export async function createNote(
  userId: string,
  input: {
    title: string;
    content: string;
    color: NoteColor;
    pinned: boolean;
  }
): Promise<Note> {
  const { data, error } = await supabase
    .from('notes')
    .insert({
      user_id: userId,
      title: input.title,
      content: input.content,
      color: input.color,
      pinned: input.pinned,
    })
    .select('*')
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return mapRowToNote(data);
}

export async function updateNote(
  id: string,
  updates: Partial<{
    title: string;
    content: string;
    color: NoteColor;
    pinned: boolean;
    archived: boolean;
  }>
): Promise<Note> {
  const { data, error } = await supabase
    .from('notes')
    .update(updates)
    .eq('id', id)
    .select('*')
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return mapRowToNote(data);
}

export async function deleteNote(id: string): Promise<void> {
  const { error } = await supabase.from('notes').delete().eq('id', id);

  if (error) {
    throw new Error(error.message);
  }
}
