import type { Note } from '../types/note';
import { NoteGrid } from '../components/notes/NoteGrid';

interface ArchivePageProps {
  notes: Note[];
  searchQuery: string;
  onUnarchiveNote: (id: string) => void;
  onDeleteNote: (id: string) => void;
}

export function ArchivePage({
  notes,
  searchQuery,
  onUnarchiveNote,
  onDeleteNote,
}: ArchivePageProps) {
  const query = searchQuery.trim().toLowerCase();
  const archivedNotes = notes.filter((n) => n.archived);
  const filteredNotes = query
    ? archivedNotes.filter(
        (n) =>
          n.title.toLowerCase().includes(query) ||
          n.content.toLowerCase().includes(query)
      )
    : archivedNotes;

  return (
    <div className="flex flex-col gap-gutter-lg">
      <header className="flex flex-col gap-gutter-xs">
        <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
          Archivo
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
          Notas guardadas fuera de la vista principal. Puedes restaurarlas
          cuando quieras.
        </p>
      </header>

      {filteredNotes.length === 0 ? (
        <div className="text-center py-section">
          <p className="font-body text-body-md text-light-on-surface-variant">
            {query
              ? 'No se encontraron notas archivadas con esa búsqueda.'
              : 'No tienes notas en el archivo.'}
          </p>
        </div>
      ) : (
        <NoteGrid
          notes={filteredNotes}
          variant="archived"
          onToggleArchive={onUnarchiveNote}
          onDelete={onDeleteNote}
        />
      )}
    </div>
  );
}
