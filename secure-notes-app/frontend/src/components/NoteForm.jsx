import { X } from "lucide-react";

function NoteForm({ title, content, loading, onTitleChange, onContentChange, onSubmit, onClose }) {
  return (
    <div className="note-modal-backdrop" role="presentation">
      <form onSubmit={onSubmit} className="note-modal" role="dialog" aria-modal="true" aria-label="Add note">
        <div className="note-modal-header">
          <h2>Add Note</h2>
          <button type="button" onClick={onClose} className="icon-btn" aria-label="Close add note form">
            <X size={18} />
          </button>
        </div>

        <label htmlFor="title">Title</label>
        <input
          id="title"
          value={title}
          onChange={(event) => onTitleChange(event.target.value)}
          placeholder="Note title"
          maxLength={120}
        />

        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          value={content}
          onChange={(event) => onContentChange(event.target.value)}
          placeholder="Write something private..."
          rows={5}
        />

        <button type="submit" disabled={loading} className="modal-primary-btn">
          {loading ? "Saving..." : "Save Note"}
        </button>
      </form>
    </div>
  );
}

export default NoteForm;
