import React, { useState } from "react";
interface Props { onSubmit: (task: { title: string; description: string; status: "todo"; priority: "low"|"medium"|"high" }) => void; }
const TaskForm: React.FC<Props> = ({ onSubmit }) => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<"low"|"medium"|"high">("medium");
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSubmit({ title, description, status: "todo", priority });
    setTitle(""); setDescription("");
  };
  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-sm p-4 space-y-3">
      <input type="text" placeholder="Task title" value={title} onChange={e => setTitle(e.target.value)}
        className="w-full border rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-300" required />
      <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)}
        className="w-full border rounded px-3 py-2 text-sm" rows={2} />
      <div className="flex items-center gap-3">
        <select value={priority} onChange={e => setPriority(e.target.value as any)} className="border rounded px-2 py-1 text-sm">
          <option value="low">Low</option><option value="medium">Medium</option><option value="high">High</option>
        </select>
        <button type="submit" className="bg-blue-600 text-white px-4 py-1.5 rounded text-sm hover:bg-blue-700">Add Task</button>
      </div>
    </form>
  );
};
export default TaskForm;
