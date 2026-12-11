import { useEffect, useState, type FormEvent } from 'react';
import { NOTE_COLOR_CLASS_MAP } from '../../data/mockData';
import type { Note, NoteColor } from '../../types/note';
import { ColorPicker } from '../common/ColorPicker';

interface EditNoteModalProps {
  note: Note;
  onClose: () => void;
  onSave: (updated: Note) => void;
  onArchive: (id: string) => void;
  onDelete: (id: string) => void;
}

export function EditNoteModal({
  note,
  onClose,
  onSave,
  onArchive,
  onDelete,
}: EditNoteModalProps) {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [color, setColor] = useState<NoteColor>(note.color);
  const [pinned, setPinned] = useState(note.pinned);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSave({
      ...note,
      title: title.trim() || 'Sin título',
      content: content.trim(),
      color,
      pinned,
      updatedAt: 'Ahora',
    });
    onClose();
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-light-on-surface/40 p-gutter-md"
      onClick={onClose}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-edit-note-title"
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-lg rounded-md border border-light-outline-variant ${NOTE_COLOR_CLASS_MAP[color]} p-gutter-lg text-light-on-surface shadow-xl transition-colors duration-state-change`}
      >
        <header className="flex items-center justify-between gap-gutter-md mb-gutter-md">
          <h1
            id="modal-edit-note-title"
            className="font-headline text-headline-md text-light-on-surface"
          >
            Editar nota
          </h1>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full text-light-on-surface-variant hover:bg-light-surface-container-high transition-colors duration-state-change cursor-pointer"
          >
            <span className="material-symbols-outlined text-[20px]">close</span>
          </button>
        </header>

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface-variant">
              Título
            </span>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest/70 px-3 py-2 font-title text-title-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-label text-label-md text-light-on-surface-variant">
              Contenido
            </span>
            <textarea
              rows={5}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest/70 px-3 py-2 font-body text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none resize-y"
            />
          </label>

          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-md text-light-on-surface-variant">
              Color de la nota
            </span>
            <ColorPicker value={color} onChange={setColor} size="md" />
          </div>

          <footer className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-md border-t border-light-outline-variant">
            <div className="flex items-center gap-1">
              <button
                type="button"
                aria-pressed={pinned}
                onClick={() => setPinned((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-light-surface-container-lowest/70 hover:bg-light-surface-container-high transition-colors duration-state-change cursor-pointer ${
                  pinned
                    ? 'text-light-secondary'
                    : 'text-light-on-surface-variant'
                }`}
              >
                <span
                  className="material-symbols-outlined text-[18px]"
                  style={{
                    fontVariationSettings: pinned ? "'FILL' 1" : "'FILL' 0",
                  }}
                >
                  push_pin
                </span>
                <span className="font-label text-label-md">
                  {pinned ? 'Fijada' : 'Fijar'}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onArchive(note.id);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-light-on-surface-variant hover:bg-light-surface-container-high transition-colors duration-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">
                  archive
                </span>
                <span className="font-label text-label-md">Archivar</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  onDelete(note.id);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-light-error hover:bg-light-error-container hover:text-light-on-error-container transition-colors duration-state-change cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]">
                  delete
                </span>
                <span className="font-label text-label-md">Eliminar</span>
              </button>
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center px-gutter-md py-2 rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
            >
              <span className="font-label text-label-lg">Guardar cambios</span>
            </button>
          </footer>
        </form>
      </section>
    </div>
  );
}
