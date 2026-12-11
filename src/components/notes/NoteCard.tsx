import { NOTE_COLOR_CLASS_MAP } from '../../data/mockData';
import type { Note } from '../../types/note';

interface NoteCardProps {
  note: Note;
  variant?: 'active' | 'archived';
  onEdit?: (note: Note) => void;
  onTogglePin?: (id: string) => void;
  onToggleArchive: (id: string) => void;
  onDelete: (id: string) => void;
}

export function NoteCard({
  note,
  variant = 'active',
  onEdit,
  onTogglePin,
  onToggleArchive,
  onDelete,
}: NoteCardProps) {
  const isArchived = variant === 'archived';

  return (
    <article
      className={`note-card h-full flex flex-col justify-between gap-gutter-sm rounded-md border border-light-outline-variant ${
        NOTE_COLOR_CLASS_MAP[note.color]
      } p-gutter-md text-light-on-surface hover:border-light-outline transition-colors duration-state-change`}
    >
      <header className="flex items-start justify-between gap-gutter-sm">
        <h3 className="font-title text-title-md text-light-on-surface text-balance">
          {note.title}
        </h3>
        {!isArchived && onTogglePin && (
          <button
            type="button"
            onClick={() => onTogglePin(note.id)}
            aria-label={note.pinned ? 'Desfijar nota' : 'Fijar nota'}
            className={`inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-light-surface-container-high transition-colors duration-state-change shrink-0 cursor-pointer ${
              note.pinned
                ? 'text-light-secondary'
                : 'text-light-on-surface-variant'
            }`}
          >
            <span
              className="material-symbols-outlined text-[18px]"
              style={{
                fontVariationSettings: note.pinned ? "'FILL' 1" : "'FILL' 0",
              }}
            >
              push_pin
            </span>
          </button>
        )}
      </header>

      <div className="flex-1">
        <p className="font-body text-body-md text-light-on-surface text-pretty whitespace-pre-line">
          {note.content}
        </p>
      </div>

      <footer className="flex items-center justify-between pt-gutter-sm">
        <span className="font-mono text-mono-sm text-light-on-surface-variant">
          {note.updatedAt}
        </span>
        <div className="flex items-center gap-1">
          {!isArchived && onEdit && (
            <button
              type="button"
              onClick={() => onEdit(note)}
              aria-label="Editar nota"
              className="inline-flex items-center justify-center w-8 h-8 rounded-full text-light-on-surface-variant hover:bg-light-surface-container-high transition-colors duration-state-change cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">edit</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => onToggleArchive(note.id)}
            aria-label={isArchived ? 'Desarchivar nota' : 'Archivar nota'}
            className="inline-flex items-center justify-center w-8 h-8 rounded-full text-light-on-surface-variant hover:bg-light-surface-container-high transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">
              {isArchived ? 'unarchive' : 'archive'}
            </span>
          </button>
          <button
            type="button"
            onClick={() => onDelete(note.id)}
            aria-label="Eliminar nota"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full text-light-on-surface-variant hover:bg-light-error-container hover:text-light-on-error-container transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">delete</span>
          </button>
        </div>
      </footer>
    </article>
  );
}
