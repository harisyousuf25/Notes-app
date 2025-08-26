import React from "react";
import "../styles/Note.css";

function Note({ note, onDelete }) {
  const timestamp = new Date(note.timestamp).toLocaleDateString("en-US");

  return (
    <div className="note-container">
      <h2 className="note-title">{note.title}</h2>
      <p className="note-content">{note.content}</p>
      <p className="note-timestamp">{timestamp}</p>
      <button className="delete-button" onClick={() => onDelete(note.id)}>
        Delete Note
      </button>
    </div>
  );
}

export default Note;
