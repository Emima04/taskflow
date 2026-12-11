
import { useState } from "react";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([
    { id: 1, title: "Learn React fundamentals", completed: true },
    { id: 2, title: "Build TaskFlow application", completed: false },
    { id: 3, title: "Learn GitHub Actions", completed: false }
  ]);

  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState("All");

  const addTask = (e) => {
    e.preventDefault();

    if (!newTask.trim()) return;

    setTasks([
      ...tasks,
      {
        id: Date.now(),
        title: newTask.trim(),
        completed: false
      }
    ]);

    setNewTask("");
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id
        ? { ...task, completed: !task.completed }
        : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === "Completed") return task.completed;
    if (filter === "Pending") return !task.completed;
    return true;
  });

  const completedCount = tasks.filter(
    task => task.completed
  ).length;

  return (
    <div className="app">
      <header>
        <h1>TaskFlow<span>.</span></h1>
        <p>Your productivity, organized.</p>
      </header>

      <main>
        <section className="stats">
          <div className="stat-card">
            <h2>{tasks.length}</h2>
            <p>Total Tasks</p>
          </div>

          <div className="stat-card">
            <h2>{completedCount}</h2>
            <p>Completed</p>
          </div>

          <div className="stat-card">
            <h2>{tasks.length - completedCount}</h2>
            <p>Pending</p>
          </div>
        </section>

        <section className="task-section">
          <h2>My Tasks</h2>

          <form onSubmit={addTask}>
            <input
              type="text"
              placeholder="What needs to be done?"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
            />
            <button type="submit">+ Add Task</button>
          </form>

          <div className="filters">
            {["All", "Pending", "Completed"].map(item => (
              <button
                key={item}
                className={filter === item ? "active" : ""}
                onClick={() => setFilter(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="task-list">
            {filteredTasks.length === 0 ? (
              <p className="empty">No tasks found.</p>
            ) : (
              filteredTasks.map(task => (
                <div className="task" key={task.id}>
                  <label>
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTask(task.id)}
                    />
                    <span className={task.completed ? "done" : ""}>
                      {task.title}
                    </span>
                  </label>

                  <button
                    className="delete"
                    onClick={() => deleteTask(task.id)}
                  >
                    Delete
                  </button>
                </div>
              ))
            )}
          </div>
        </section>
      </main>

      <footer>
        Built with React & Vite | TaskFlow
      </footer>
    </div>
  );
}

export default App;
