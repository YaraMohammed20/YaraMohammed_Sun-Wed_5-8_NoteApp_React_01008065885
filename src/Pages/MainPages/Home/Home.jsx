import React, { useState, useEffect } from "react";
import Navbar from "../../../Components/NavBar";
import AddNoteModal from "../../../Components/Modal";
import NoteCard from "../../../Components/NoteCard";
import {
  getUserNotes,
  deleteNoteApi,
} from "../../../lib/API/NotesAPI";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [notes, setNotes] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingNote, setEditingNote] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchNotes() {
      try {
        const res = await getUserNotes();
        setNotes(Array.isArray(res) ? res : []);
      } catch (err) {
        console.error("Error loading notes:", err);
        toast.error("Failed to load notes");
        setNotes([]);
      }
    }
    fetchNotes();
  }, []);

  const handleAddNote = (newNote) => {
    setNotes((prev) => [...prev, newNote]);
    toast.success("Note added successfully 🎉");
  };

  const handleEditNote = (updatedNote) => {
    setNotes((prev) =>
      prev.map((n) => (n._id === updatedNote._id ? updatedNote : n))
    );
    toast.success("Note updated ✏️");
  };

  const handleDeleteNote = async (id) => {
    try {
      await deleteNoteApi(id);
      setNotes((prev) => prev.filter((n) => n._id !== id));
      toast.info("Note deleted 🗑️");
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete note ❌");
    }
  };

const handleSignOut = () => {
    localStorage.removeItem("token"); 
    navigate("/login"); 
  };

  return (
    <div>
      <Navbar
        onSignOut={handleSignOut}
        setIsModalOpen={setIsModalOpen}
      />

      <div className="p-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {notes.length === 0 ? (
          <p className="text-gray-500">No notes yet. Add one!</p>
        ) : (
          notes.map((note) => (
            <NoteCard
              key={note._id}
              note={note}
              onEdit={() => {
                setEditingNote(note);
                setIsModalOpen(true);
              }}
              onDelete={() => handleDeleteNote(note._id)}
            />
          ))
        )}
      </div>

      <AddNoteModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingNote(null);
        }}
        onNoteAdded={handleAddNote}
        onNoteUpdated={handleEditNote}
        editingNote={editingNote}
      />
    </div>
  );
}
