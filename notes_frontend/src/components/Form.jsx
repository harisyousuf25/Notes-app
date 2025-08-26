import { useState } from "react";
import { ACCESS_TOKEN, REFRESH_TOKEN } from "../constants";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import "../styles/Form.css";
import LoadingIndicator from "../components/LoadingIndicator";

function Form({ route, method }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const name = method === "login" ? "Login" : "Register";
  const alt_method = method === "login" ? "register" : "login";
  const alt_message = method === "login" ? "Don't Have An Account?" : "Already Have An Account?";

  const handleSubmit = async (e) => {
    setLoading(true);
    e.preventDefault();

    try {
      const res = await api.post(route, { username, password });
      if (method === "login") {
        localStorage.setItem(ACCESS_TOKEN, res.data.access);
        localStorage.setItem(REFRESH_TOKEN, res.data.refresh);
        navigate("/");
      } else {
        navigate("/login");
      }
    } catch (error) {
      alert(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <form className="form-container" onSubmit={handleSubmit}>
        <h1>{name}</h1>
        <input
          className="form-input"
          type="text"
          placeholder="username"
          id="username"
          onChange={(e) => setUsername(e.target.value)}
        />
        <input
          className="form-input"
          type="password"
          placeholder="password"
          id="password"
          onChange={(e) => setPassword(e.target.value)}
        />
        {loading && <LoadingIndicator />}
        <p>{alt_message}</p>
        <Link to={`/${alt_method}`}>Click Here!</Link>
        <button className="form-button" type="submit">
          {name}
        </button>
      </form>
    </div>
  );
}

export default Form;
