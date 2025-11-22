import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import api from "../api/api";
import TaskForm from "../components/TaskForm";
import TaskItem from "../components/TaskItem";

const Dashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);

  const loadTasks = async () => {
    const res = await api.get("/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const handleCreated = (task) => setTasks([task, ...tasks]);
  const handleUpdated = (t) =>
    setTasks(tasks.map((x) => (x._id === t._id ? t : x)));
  const handleDeleted = (id) =>
    setTasks(tasks.filter((x) => x._id !== id));

  if (!user) return <h3>Debes iniciar sesión</h3>;

  return (
    <div>
      <h1>Tareas de {user.name}</h1>

      <TaskForm onCreated={handleCreated} />

      <ul>
        {tasks.map((task) => (
          <TaskItem
            key={task._id}
            task={task}
            onUpdated={handleUpdated}
            onDeleted={handleDeleted}
          />
        ))}
      </ul>
    </div>
  );
};

export default Dashboard;
