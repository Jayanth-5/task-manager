import React, { useState, useEffect } from "react";
import TaskList from "./components/TaskList";
import TaskForm from "./components/TaskForm";
import { fetchTasks, createTask, updateTask, deleteTask } from "./api/taskApi";

interface Task {
  id: number; title: string; description: string;
  status: "todo" | "in-progress" | "done"; priority: "low" | "medium" | "high";
  created_at: string;
}

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => { loadTasks(); }, []);

  const loadTasks = async () => {
    try { const data = await fetchTasks(); setTasks(data); }
    catch (err) { console.error("Failed to load tasks:", err); }
    finally { setLoading(false); }
  };

  const handleCreate = async (task: Omit<Task, "id" | "created_at">) => {
    const newTask = await createTask(task);
    setTasks(prev => [newTask, ...prev]);
  };

  const handleUpdate = async (id: number, updates: Partial<Task>) => {
    const updated = await updateTask(id, updates);
    setTasks(prev => prev.map(t => t.id === id ? updated : t));
  };

  const handleDelete = async (id: number) => {
    await deleteTask(id);
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const filtered = filter === "all" ? tasks : tasks.filter(t => t.status === filter);

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Task Manager</h1>
        <TaskForm onSubmit={handleCreate} />
        <div className="flex gap-2 my-4">
          {["all","todo","in-progress","done"].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className={`px-4 py-1 rounded-full text-sm font-medium ${filter === f ? "bg-blue-600 text-white" : "bg-white text-gray-600 border"}`}>
              {f}
            </button>
          ))}
        </div>
        {loading ? <p>Loading...</p> : <TaskList tasks={filtered} onUpdate={handleUpdate} onDelete={handleDelete} />}
      </div>
    </div>
  );
};
export default App;
