import React from 'react';
import { BookOpen } from 'lucide-react';

export default function SubjectCard({ subject, tasks }) {
  const subjectTasks = tasks.filter(t => t.subject === subject);
  const total = subjectTasks.length;
  const completed = subjectTasks.filter(t => t.completed).length;
  const progress = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm space-y-4">
      <div className="flex items-center gap-3">
        <div className="p-2.5 bg-slate-100 text-slate-800 rounded-lg">
          <BookOpen size={20} />
        </div>
        <div>
          <h3 className="font-bold text-slate-900">{subject}</h3>
          <p className="text-xs text-gray-500">{total} {total === 1 ? 'task' : 'tasks'} assigned</p>
        </div>
      </div>

      <div className="space-y-1">
        <div className="flex justify-between text-xs font-medium text-gray-600">
          <span>{completed} of {total} completed</span>
          <span>{progress}%</span>
        </div>
        <div className="w-full bg-gray-100 h-2 rounded-full overflow-hidden">
          <div 
            className="bg-slate-900 h-full rounded-full transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}