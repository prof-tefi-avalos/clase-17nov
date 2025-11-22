import api from "../api/api";

const TaskItem = ({ task, onUpdated, onDeleted }) => {
  const toggle = async () => {
    const res = await api.put(`/tasks/${task._id}`, {
      completed: !task.completed,
    });
    onUpdated(res.data);
  };

  const remove = async () => {
    await api.delete(`/tasks/${task._id}`);
    onDeleted(task._id);
  };

  return (
    <li>
      <span
        onClick={toggle}
        style={{
          textDecoration: task.completed ? "line-through" : "none",
          cursor: "pointer",
        }}
      >
        {task.title}
      </span>
      <button onClick={remove}>❌</button>
    </li>
  );
};

export default TaskItem;
