import type { Note } from '../../types/note';
import { NoteCard } from './NoteCard';

interface NoteGridProps {
  title?: string;
  icon?: string;
  notes: Note[];
  variant?: 'active' | 'archived';
  onEdit?: (note: Note) => void;
  onTogglePin?: (id: string) => void;
  onToggleArchive: (id: string) => void;
  onDelete: (id: string) => void;
}

export function NoteGrid({
  title,
  icon,
  notes,
  variant = 'active',
  onEdit,
  onTogglePin,
  onToggleArchive,
  onDelete,
}: NoteGridProps) {
  if (notes.length === 0) return null;

  return (
    <section aria-label={title ?? 'Notas'} className="flex flex-col gap-gutter-md">
      {title && (
        <div className="flex items-center gap-gutter-xs">
          {icon && (
            <span
              className="material-symbols-outlined text-[18px] text-light-secondary"
              style={{ fontVariationSettings: "'FILL' 1" }}
            >
              {icon}
            </span>
          )}
          <h2 className="font-label text-label-md text-light-on-surface-variant uppercase tracking-wider">
            {title}
          </h2>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-md items-stretch">
        {notes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            variant={variant}
            onEdit={onEdit}
            onTogglePin={onTogglePin}
            onToggleArchive={onToggleArchive}
            onDelete={onDelete}
          />
        ))}
      </div>
    </section>
  );
}
