import React, { useState, useEffect } from "react";
import { addNoteApi, updateNoteApi } from "../lib/API/NotesAPI";

export default function AddNoteModal({
  isOpen,
  onClose,
  onNoteAdded,
  onNoteUpdated,
  editingNote,
}) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
    } else {
      setTitle("");
      setContent("");
    }
  }, [editingNote, isOpen]);

  const handleClose = () => {
    setTitle("");
    setContent("");
    setError(null);
    onClose();
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      if (editingNote) {
        const res = await updateNoteApi(editingNote._id, title, content);
        onNoteUpdated(res.note);
      } else {
        const res = await addNoteApi(title, content);
        onNoteAdded(res.note);
      }
      handleClose();
    } catch (err) {
      console.error(err);
      setError("Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white rounded-2xl w-full max-w-md p-6 relative shadow-lg">
        <button
          onClick={handleClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 font-bold"
        >
          ✕
        </button>

        <h2 className="text-xl font-bold text-black mb-4">
          {editingNote ? "Edit Note" : "Add Note"}{" "}
          <span className="text-pink-600">!</span>
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-4 py-2 border border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
            required
          />

          <textarea
            placeholder="Content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full px-4 py-2 border border-black rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-400"
            rows={4}
            required
          />

          {error && <p className="text-red-500">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-white rounded-2xl border border-pink-500 text-pink-500 hover:bg-gray-200 py-2 font-semibold transition"
          >
            {loading
              ? "Saving..."
              : editingNote
              ? "Update Note"
              : "Save Note"}
          </button>
        </form>
      </div>
    </div>
  );
}
