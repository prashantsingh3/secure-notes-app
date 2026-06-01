import { Trash2 } from "lucide-react";

function NoteCard({ note, onDelete, disabled = false }) {
  const preview = note.preview || note.decryptedContent || "Short preview of the note content.";

  return (
    <article className="note-card">
      <div className="note-card-copy">
        <h3>{note.title || "Note Title"}</h3>
        <p>{preview}</p>
      </div>
      <button
        type="button"
        onClick={() => !disabled && onDelete?.(note._id)}
        className="note-delete-btn"
        aria-label={`Delete ${note.title || "note"}`}
        disabled={disabled}
      >
        <Trash2 size={18} strokeWidth={2.5} />
      </button>
    </article>
  );
}

export default NoteCard;
