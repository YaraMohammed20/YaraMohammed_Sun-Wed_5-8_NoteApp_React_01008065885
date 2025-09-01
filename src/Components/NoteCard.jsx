import React from "react";

export default function NoteCard({ note, onEdit, onDelete }) {
  return (
    <div className="p-4 rounded-xl shadow-md border border-pink-200 bg-pink-50 flex flex-col justify-between hover:shadow-lg transition-shadow duration-200">
      <div>
        <h2 className="text-lg font-semibold text-black mb-2">{note.title}</h2>
        <p className="text-gray-700 line-clamp-2">
          {note.content.length > 100 ? note.content.slice(0, 100) + "..." : note.content}
        </p>
      </div>

      <div className="flex gap-2 mt-4">
        <button
          onClick={() => onEdit(note)}
          aria-label={`Edit note: ${note.title}`}
          className="flex-1 border border-gray-500 text-gray-500 px-2 py-1 rounded-lg hover:bg-gray-100"
        >
          Edit
        </button>
        <button
          onClick={() => onDelete(note._id)}
          aria-label={`Delete note: ${note.title}`}
          className="flex-1 border border-red-500 text-red-500 px-2 py-1 rounded-lg hover:bg-red-100"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
