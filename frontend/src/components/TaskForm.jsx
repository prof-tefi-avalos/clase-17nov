import { useState } from "react";
import api from "../api/api";

const TaskForm = ({ onCreated }) => {
  const [title, setTitle] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const res = await api.post("/tasks", { title });
    onCreated(res.data);
    setTitle("");
  };

  return (
    <form onSubmit={submit}>
      <input
        type="text"
        placeholder="Nueva tarea"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <button>Agregar</button>
    </form>
  );
};

export default TaskForm;
