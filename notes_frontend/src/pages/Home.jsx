import { useState, useEffect } from "react";
import api from "../api";
import Note from "../components/Note";
import "../styles/Home.css";
import { Logout } from "../App";
import { useNavigate } from "react-router-dom";

function Home() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    getNotes();
  }, []);

  const getNotes = () => {
    api
      .get("api/notes/")
      .then((res) => res.data)
      .then((data) => setNotes(data))
      .catch((error) => alert(error));
  };

  const DeleteNote = (id) => {
    api
      .delete(`api/notes/delete/${id}/`)
      .then((res) => {
        if (res.status === 204) alert("Note Deleted");
        else alert("Failed to Delete Note");
        getNotes();
      })
      .catch((error) => alert(error));
  };

  const CreateNote = (e) => {
    e.preventDefault();
    api
      .post("api/notes/", { title, content })
      .then((res) => {
        if (res.status === 201) alert("Note Created");
        else alert("failed to create note");
        console.log(res.data);
        getNotes();
      })
      .catch((error) => alert(error));
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate("/login");
  };

  return (
    <div>
      <div className="notes-section">
        <h2>Notes</h2>
        <button className="logout-button" onClick={handleLogout}>
          Logout
        </button>
      </div>
      {notes.map((note) => (
        <Note note={note} onDelete={DeleteNote} key={note.id} />
      ))}
      <br />
      <h2>Create A Note</h2>
      <br />
      <form onSubmit={CreateNote}>
        <label htmlFor="title">Title :</label>
        <input
          type="text"
          id="title"
          name="title"
          required
          onChange={(e) => setTitle(e.target.value)}
          value={title}
        />
        <br />
        <label htmlFor="content">Content :</label>
        <textarea
          id="content"
          name="content"
          required
          onChange={(e) => setContent(e.target.value)}
          value={content}
        />
        <br />
        <input type="submit" value="Submit"></input>
      </form>
    </div>
  );
}

export default Home;
