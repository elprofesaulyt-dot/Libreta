import { NOTE_COLOR_OPTIONS } from '../../data/mockData';
import type { NoteColor } from '../../types/note';

interface ColorPickerProps {
  value: NoteColor;
  onChange: (color: NoteColor) => void;
  size?: 'sm' | 'md';
}

export function ColorPicker({
  value,
  onChange,
  size = 'sm',
}: ColorPickerProps) {
  const sizeClass = size === 'md' ? 'w-8 h-8' : 'w-6 h-6';

  return (
    <div
      className={`flex flex-wrap items-center ${
        size === 'md' ? 'gap-gutter-sm' : 'gap-gutter-xs'
      }`}
      role="radiogroup"
      aria-label="Color de la nota"
    >
      {NOTE_COLOR_OPTIONS.map((option) => {
        const isSelected = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={isSelected}
            aria-label={option.label}
            onClick={() => onChange(option.id)}
            className={`${sizeClass} rounded-full ${option.bgClass} ${
              isSelected
                ? 'border-2 border-light-primary'
                : 'border border-light-outline-variant'
            } transition-transform duration-state-change hover:scale-105 cursor-pointer`}
          />
        );
      })}
    </div>
  );
}
