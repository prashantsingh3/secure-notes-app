import { CircleUserRound, Search } from "lucide-react";

import Alert from "./Alert.jsx";
import NoteCard from "./NoteCard.jsx";

const placeholderNotes = [
  { _id: "placeholder-1", title: "Note Title", preview: "Short preview of the note content." },
  { _id: "placeholder-2", title: "Note Title", preview: "Short preview of the note content." },
  { _id: "placeholder-3", title: "Note Title", preview: "Short preview of the note content." },
];

function NotesPanel({
  notes = [],
  search = "",
  onSearchChange,
  onAddNote,
  onDeleteNote,
  onLogout,
  error = "",
  success = "",
  preview = false,
}) {
  const showPlaceholders = preview || notes.length === 0;
  const displayNotes = showPlaceholders ? placeholderNotes : notes;

  return (
    <section className="notes-shell" aria-label="Secure notes dashboard">
      <header className="notes-header">
        <h2>Secure Notes</h2>
        <div className="notes-header-actions">
          <button type="button" onClick={onLogout} className="logout-btn" disabled={preview}>
            Logout
          </button>
          <CircleUserRound className="avatar-icon" size={29} strokeWidth={2.4} />
        </div>
      </header>

      <div className="notes-body">
        <div className="notes-toolbar">
          <button type="button" onClick={onAddNote} className="add-note-btn" disabled={preview}>
            Add Note
          </button>
          <div className="search-control">
            <Search size={15} strokeWidth={2.5} />
            <input
              value={search}
              onChange={(event) => onSearchChange?.(event.target.value)}
              placeholder="Search"
              disabled={preview}
              aria-label="Search notes"
            />
          </div>
        </div>

        {(error || success) && (
          <div className="panel-alerts">
            <Alert>{error}</Alert>
            <Alert type="success">{success}</Alert>
          </div>
        )}

        <div className="note-list">
          {displayNotes.map((note) => (
            <NoteCard
              key={note._id}
              note={note}
              onDelete={onDeleteNote}
              disabled={showPlaceholders}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default NotesPanel;
