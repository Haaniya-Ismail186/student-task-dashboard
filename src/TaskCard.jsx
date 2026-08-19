import React from 'react';
import { Check, Trash2, Calendar, Tag } from 'lucide-react';

export default function TaskCard({ task, onToggleComplete, onDeleteTask }) {
  const priorityColors = {
    High: 'bg-red-100 text-red-700 border-red-200',
    Medium: 'bg-amber-100 text-amber-700 border-amber-200',
    Low: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  };

  return (
    <div className={`p-4 bg-white rounded-xl border transition-all ${
      task.completed ? 'border-gray-200 bg-gray-50/50' : 'border-gray-200 shadow-sm hover:border-slate-300'
    }`}>
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <button
            onClick={() => onToggleComplete(task.id)}
            className={`mt-1 w-5 h-5 rounded border flex items-center justify-center transition-colors ${
              task.completed 
                ? 'bg-slate-900 border-slate-900 text-white' 
                : 'border-gray-300 hover:border-slate-900'
            }`}
          >
            {task.completed && <Check size={14} />}
          </button>
          <div>
            <h4 className={`font-semibold text-sm ${task.completed ? 'line-through text-gray-400' : 'text-slate-900'}`}>
              {task.title}
            </h4>
            <div className="flex flex-wrap items-center gap-2 mt-2 text-xs text-gray-500">
              <span className="flex items-center gap-1 bg-gray-100 px-2 py-0.5 rounded text-gray-600">
                <Tag size={12} />
                {task.subject}
              </span>
              <span className="flex items-center gap-1">
                <Calendar size={12} />
                {task.dueDate}
              </span>
              <span className={`px-2 py-0.5 rounded border text-[11px] font-medium ${priorityColors[task.priority]}`}>
                {task.priority}
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={() => onDeleteTask(task.id)}
          className="text-gray-400 hover:text-red-600 p-1 rounded hover:bg-red-50 transition-colors"
          title="Delete Task"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
}