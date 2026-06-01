import { useEffect, useMemo, useState } from "react";

import NoteForm from "../components/NoteForm.jsx";
import NotesPanel from "../components/NotesPanel.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../services/api";
import { decryptNoteContent, encryptNoteContent } from "../utils/crypto";

function Dashboard() {
  const { noteKey, logout } = useAuth();
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function fetchNotes() {
    setFetching(true);
    setError("");

    try {
      const { data } = await api.get("/notes");
      setNotes(data.notes || []);
    } catch (err) {
      setError(err.response?.data?.message || "Could not fetch notes.");
    } finally {
      setFetching(false);
    }
  }

  useEffect(() => {
    fetchNotes();
  }, []);

  const decryptedNotes = useMemo(
    () =>
      notes.map((note) => ({
        ...note,
        decryptedContent: decryptNoteContent(note.content, noteKey),
      })),
    [notes, noteKey]
  );

  const visibleNotes = useMemo(() => {
    const query = search.toLowerCase().trim();

    if (!query) return decryptedNotes;

    return decryptedNotes.filter((note) => {
      return (
        note.title.toLowerCase().includes(query) ||
        note.decryptedContent.toLowerCase().includes(query)
      );
    });
  }, [decryptedNotes, search]);

  async function handleAddNote(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (!title.trim() || !content.trim()) {
      setError("Title and content are required.");
      return;
    }

    setLoading(true);

    try {
      const encryptedContent = encryptNoteContent(content, noteKey);
      const { data } = await api.post("/notes", {
        title: title.trim(),
        content: encryptedContent,
      });

      setNotes((currentNotes) => [data.note, ...currentNotes]);
      setTitle("");
      setContent("");
      setShowForm(false);
      setSuccess("Note encrypted and saved.");
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Could not save note.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDeleteNote(id) {
    setError("");
    setSuccess("");

    try {
      await api.delete(`/notes/${id}`);
      setNotes((currentNotes) => currentNotes.filter((note) => note._id !== id));
      setSuccess("Note deleted.");
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete note.");
    }
  }

  const noteKeyError = !noteKey
    ? "Encryption key is not available. Log out and log in again to decrypt or create notes."
    : "";

  return (
    <main className="app-stage single-panel-stage">
      <NotesPanel
        notes={fetching ? [] : visibleNotes}
        search={search}
        onSearchChange={setSearch}
        onAddNote={() => {
          setError("");
          setSuccess("");
          setShowForm(true);
        }}
        onDeleteNote={handleDeleteNote}
        onLogout={logout}
        error={error || noteKeyError}
        success={success}
      />

      {showForm && (
        <NoteForm
          title={title}
          content={content}
          loading={loading}
          onTitleChange={setTitle}
          onContentChange={setContent}
          onSubmit={handleAddNote}
          onClose={() => setShowForm(false)}
        />
      )}
    </main>
  );
}

export default Dashboard;
