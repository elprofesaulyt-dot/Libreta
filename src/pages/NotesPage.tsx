import type { Note, NoteColor } from '../types/note';
import { NoteComposer } from '../components/notes/NoteComposer';
import { NoteGrid } from '../components/notes/NoteGrid';

interface NotesPageProps {
  notes: Note[];
  searchQuery: string;
  onAddNote: (data: {
    title: string;
    content: string;
    color: NoteColor;
    pinned: boolean;
  }) => void;
  onEditNote: (note: Note) => void;
  onTogglePin: (id: string) => void;
  onArchiveNote: (id: string) => void;
  onDeleteNote: (id: string) => void;
}

export function NotesPage({
  notes,
  searchQuery,
  onAddNote,
  onEditNote,
  onTogglePin,
  onArchiveNote,
  onDeleteNote,
}: NotesPageProps) {
  const query = searchQuery.trim().toLowerCase();
  const activeNotes = notes.filter((n) => !n.archived);
  const filteredNotes = query
    ? activeNotes.filter(
        (n) =>
          n.title.toLowerCase().includes(query) ||
          n.content.toLowerCase().includes(query)
      )
    : activeNotes;

  const pinnedNotes = filteredNotes.filter((n) => n.pinned);
  const otherNotes = filteredNotes.filter((n) => !n.pinned);

  return (
    <>
      <NoteComposer onAddNote={onAddNote} />

      {filteredNotes.length === 0 ? (
        <div className="text-center py-section">
          <p className="font-body text-body-md text-light-on-surface-variant">
            {query
              ? 'No se encontraron notas que coincidan con tu búsqueda.'
              : 'Aún no tienes notas activas. Crea tu primera nota arriba.'}
          </p>
        </div>
      ) : (
        <>
          <NoteGrid
            title="Fijadas"
            icon="push_pin"
            notes={pinnedNotes}
            variant="active"
            onEdit={onEditNote}
            onTogglePin={onTogglePin}
            onToggleArchive={onArchiveNote}
            onDelete={onDeleteNote}
          />

          <NoteGrid
            title="Otras notas"
            notes={otherNotes}
            variant="active"
            onEdit={onEditNote}
            onTogglePin={onTogglePin}
            onToggleArchive={onArchiveNote}
            onDelete={onDeleteNote}
          />
        </>
      )}
    </>
  );
}
