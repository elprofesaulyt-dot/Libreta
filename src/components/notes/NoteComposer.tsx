import { useState, type FormEvent } from 'react';
import { NOTE_COLOR_CLASS_MAP } from '../../data/mockData';
import type { NoteColor } from '../../types/note';
import { ColorPicker } from '../common/ColorPicker';

interface NoteComposerProps {
  onAddNote: (data: {
    title: string;
    content: string;
    color: NoteColor;
    pinned: boolean;
  }) => void;
}

export function NoteComposer({ onAddNote }: NoteComposerProps) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [color, setColor] = useState<NoteColor>('default');
  const [pinned, setPinned] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const trimmedTitle = title.trim();
    const trimmedContent = content.trim();
    if (!trimmedTitle && !trimmedContent) return;

    onAddNote({
      title: trimmedTitle || 'Sin título',
      content: trimmedContent,
      color,
      pinned,
    });

    setTitle('');
    setContent('');
    setColor('default');
    setPinned(false);
  }

  return (
    <section aria-label="Crear una nota" className="w-full max-w-2xl mx-auto">
      <form
        onSubmit={handleSubmit}
        className={`rounded-md border border-light-outline-variant ${NOTE_COLOR_CLASS_MAP[color]} p-gutter-md flex flex-col gap-gutter-sm transition-colors duration-state-change`}
      >
        <div className="flex items-center justify-between gap-gutter-sm">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Título de la nota"
            className="w-full border-0 bg-transparent p-0 font-title text-title-md text-light-on-surface placeholder:text-light-on-surface-variant focus:ring-0 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setPinned((prev) => !prev)}
            aria-label="Fijar nueva nota"
            aria-pressed={pinned}
            className={`inline-flex items-center justify-center w-8 h-8 rounded-full hover:bg-light-surface-container transition-colors duration-state-change shrink-0 cursor-pointer ${
              pinned ? 'text-light-secondary' : 'text-light-on-surface-variant'
            }`}
          >
            <span
              className="material-symbols-outlined text-[18px]"
              style={{ fontVariationSettings: pinned ? "'FILL' 1" : "'FILL' 0" }}
            >
              push_pin
            </span>
          </button>
        </div>

        <textarea
          rows={2}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Crear una nota..."
          className="w-full border-0 bg-transparent p-0 resize-none font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:ring-0 focus:outline-none"
        />

        <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
          <ColorPicker value={color} onChange={setColor} size="sm" />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-gutter-xs px-gutter-md py-1.5 rounded-md bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
          >
            <span className="font-label text-label-lg">Añadir nota</span>
          </button>
        </div>
      </form>
    </section>
  );
}
