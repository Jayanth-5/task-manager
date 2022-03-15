import React from "react";
interface Task { id: number; title: string; description: string; status: string; priority: string; }
interface Props { tasks: Task[]; onUpdate: (id: number, u: Partial<Task>) => void; onDelete: (id: number) => void; }
const colors: Record<string,string> = { high:"bg-red-100 text-red-700", medium:"bg-yellow-100 text-yellow-700", low:"bg-green-100 text-green-700" };
const TaskList: React.FC<Props> = ({ tasks, onUpdate, onDelete }) => {
  if (!tasks.length) return <p className="text-gray-400 mt-8 text-center">No tasks found.</p>;
  return (
    <div className="space-y-3">
      {tasks.map(task => (
        <div key={task.id} className="bg-white rounded-lg shadow-sm p-4 flex items-center justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <h3 className="font-medium text-gray-800">{task.title}</h3>
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${colors[task.priority]}`}>{task.priority}</span>
            </div>
            <p className="text-sm text-gray-500">{task.description}</p>
          </div>
          <div className="flex items-center gap-2 ml-4">
            <select value={task.status} onChange={e => onUpdate(task.id, { status: e.target.value as any })} className="text-sm border rounded px-2 py-1">
              <option value="todo">Todo</option>
              <option value="in-progress">In Progress</option>
              <option value="done">Done</option>
            </select>
            <button onClick={() => onDelete(task.id)} className="text-red-400 hover:text-red-600 text-sm">Delete</button>
          </div>
        </div>
      ))}
    </div>
  );
};
export default TaskList;
