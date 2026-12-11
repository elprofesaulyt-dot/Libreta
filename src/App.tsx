import { useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { AppShell } from './components/layout/AppShell';
import { EditNoteModal } from './components/notes/EditNoteModal';
import { supabase } from './lib/supabase';
import { ArchivePage } from './pages/ArchivePage';
import { LoginPage } from './pages/LoginPage';
import { NotesPage } from './pages/NotesPage';
import { RegisterPage } from './pages/RegisterPage';
import {
  createNote,
  deleteNote,
  fetchNotes,
  updateNote,
} from './services/notesService';
import type { Note, NoteColor, User } from './types/note';

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0 || !parts[0]) return 'U';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function mapSessionToUser(session: Session): User {
  const email = session.user.email ?? '';
  const metadataName =
    (session.user.user_metadata?.full_name as string | undefined) ||
    email.split('@')[0] ||
    'Usuario';

  return {
    name: metadataName,
    email,
    initials: getInitials(metadataName),
  };
}

export function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authView, setAuthView] = useState<'login' | 'register'>('login');
  const [appView, setAppView] = useState<'notes' | 'archive'>('notes');
  const [notes, setNotes] = useState<Note[]>([]);
  const [loadedUserId, setLoadedUserId] = useState<string | null>(null);
  const [notesError, setNotesError] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [editingNote, setEditingNote] = useState<Note | null>(null);

  const notesLoading = Boolean(session && loadedUserId !== session.user.id);

  useEffect(() => {
    let active = true;

    supabase.auth.getSession().then(({ data }) => {
      if (!active) return;
      setSession(data.session);
      setAuthLoading(false);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      if (!nextSession) {
        setNotes([]);
        setLoadedUserId(null);
        setEditingNote(null);
        setSearchQuery('');
      }
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!session) return;

    let active = true;
    const currentUserId = session.user.id;

    fetchNotes()
      .then((data) => {
        if (active) {
          setNotes(data);
          setNotesError('');
        }
      })
      .catch((err: Error) => {
        if (active) setNotesError(err.message);
      })
      .finally(() => {
        if (active) setLoadedUserId(currentUserId);
      });

    return () => {
      active = false;
    };
  }, [session]);

  async function handleLogout() {
    await supabase.auth.signOut();
    setAuthView('login');
  }

  async function handleAddNote(data: {
    title: string;
    content: string;
    color: NoteColor;
    pinned: boolean;
  }) {
    if (!session) return;
    setNotesError('');
    try {
      const created = await createNote(session.user.id, data);
      setNotes((prev) => [created, ...prev]);
    } catch (err) {
      setNotesError(
        err instanceof Error ? err.message : 'No se pudo crear la nota.'
      );
    }
  }

  async function handleSaveNote(updated: Note) {
    setNotesError('');
    try {
      const saved = await updateNote(updated.id, {
        title: updated.title,
        content: updated.content,
        color: updated.color,
        pinned: updated.pinned,
      });
      setNotes((prev) =>
        prev.map((note) => (note.id === saved.id ? saved : note))
      );
    } catch (err) {
      setNotesError(
        err instanceof Error ? err.message : 'No se pudo actualizar la nota.'
      );
    }
  }

  async function handleTogglePin(id: string) {
    const target = notes.find((n) => n.id === id);
    if (!target) return;
    setNotesError('');
    try {
      const saved = await updateNote(id, { pinned: !target.pinned });
      setNotes((prev) =>
        prev.map((note) => (note.id === saved.id ? saved : note))
      );
    } catch (err) {
      setNotesError(
        err instanceof Error ? err.message : 'No se pudo fijar la nota.'
      );
    }
  }

  async function handleToggleArchive(id: string) {
    const target = notes.find((n) => n.id === id);
    if (!target) return;
    setNotesError('');
    try {
      const saved = await updateNote(id, {
        archived: !target.archived,
        pinned: false,
      });
      setNotes((prev) =>
        prev.map((note) => (note.id === saved.id ? saved : note))
      );
    } catch (err) {
      setNotesError(
        err instanceof Error ? err.message : 'No se pudo archivar la nota.'
      );
    }
  }

  async function handleDeleteNote(id: string) {
    setNotesError('');
    try {
      await deleteNote(id);
      setNotes((prev) => prev.filter((note) => note.id !== id));
    } catch (err) {
      setNotesError(
        err instanceof Error ? err.message : 'No se pudo eliminar la nota.'
      );
    }
  }

  if (authLoading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-light-surface">
        <p className="font-body text-body-md text-light-on-surface-variant">
          Cargando Libreta...
        </p>
      </main>
    );
  }

  if (!session) {
    if (authView === 'register') {
      return <RegisterPage onGoToLogin={() => setAuthView('login')} />;
    }
    return <LoginPage onGoToRegister={() => setAuthView('register')} />;
  }

  const currentUser = mapSessionToUser(session);

  return (
    <>
      <AppShell
        user={currentUser}
        currentRoute={appView}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onNavigate={(nextRoute) => {
          setSearchQuery('');
          setAppView(nextRoute);
        }}
        onLogout={handleLogout}
      >
        {notesError && (
          <div
            role="alert"
            className="rounded-md border border-light-error bg-light-error-container px-gutter-md py-2 font-body text-body-md text-light-on-error-container"
          >
            {notesError}
          </div>
        )}

        {notesLoading ? (
          <div className="text-center py-section">
            <p className="font-body text-body-md text-light-on-surface-variant">
              Cargando tus notas...
            </p>
          </div>
        ) : appView === 'notes' ? (
          <NotesPage
            notes={notes}
            searchQuery={searchQuery}
            onAddNote={handleAddNote}
            onEditNote={setEditingNote}
            onTogglePin={handleTogglePin}
            onArchiveNote={handleToggleArchive}
            onDeleteNote={handleDeleteNote}
          />
        ) : (
          <ArchivePage
            notes={notes}
            searchQuery={searchQuery}
            onUnarchiveNote={handleToggleArchive}
            onDeleteNote={handleDeleteNote}
          />
        )}
      </AppShell>

      {editingNote && (
        <EditNoteModal
          key={editingNote.id}
          note={editingNote}
          onClose={() => setEditingNote(null)}
          onSave={handleSaveNote}
          onArchive={handleToggleArchive}
          onDelete={handleDeleteNote}
        />
      )}
    </>
  );
}

export default App;
