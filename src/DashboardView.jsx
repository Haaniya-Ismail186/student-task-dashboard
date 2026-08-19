import React from 'react';
import StatsCard from './StatsCard';
import TaskCard from './TaskCard';
import SubjectCard from './SubjectCard';
import { CheckSquare, Clock, List, Award, Plus } from 'lucide-react';

export default function DashboardView({ tasks, subjects, onToggleComplete, onDeleteTask, onQuickAdd }) {
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;
  const progressPercentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  const today = new Date().toISOString().split('T')[0];
  const todaysTasks = tasks.filter(t => t.dueDate === today);

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 text-white p-6 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold">Welcome back, Alex! 👋</h1>
          <p className="text-slate-300 text-sm mt-1">Here is a quick breakdown of your progress today.</p>
        </div>
        <button
          onClick={onQuickAdd}
          className="flex items-center gap-2 bg-white text-slate-900 px-4 py-2.5 rounded-lg text-sm font-semibold hover:bg-slate-100 transition-colors"
        >
          <Plus size={18} />
          Quick Add Task
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatsCard title="Total Tasks" value={total} icon={List} colorClass="bg-slate-700" />
        <StatsCard title="Completed" value={completed} icon={CheckSquare} colorClass="bg-emerald-600" />
        <StatsCard title="Pending" value={pending} icon={Clock} colorClass="bg-amber-600" />
        <StatsCard title="Overall Progress" value={`${progressPercentage}%`} icon={Award} colorClass="bg-blue-600" />
      </div>

      <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm space-y-2">
        <div className="flex justify-between text-sm font-semibold text-slate-800">
          <span>Overall Course Completion</span>
          <span>{progressPercentage}%</span>
        </div>
        <div className="w-full bg-gray-100 h-3 rounded-full overflow-hidden">
          <div 
            className="bg-slate-900 h-full rounded-full transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Today's Due Tasks</h2>
          {todaysTasks.length === 0 ? (
            <div className="bg-white p-6 text-center rounded-xl border border-gray-200 text-gray-500 text-sm">
              No tasks due today! Check all tasks to stay ahead.
            </div>
          ) : (
            <div className="space-y-3">
              {todaysTasks.map(task => (
                <TaskCard 
                  key={task.id} 
                  task={task} 
                  onToggleComplete={onToggleComplete} 
                  onDeleteTask={onDeleteTask} 
                />
              ))}
            </div>
          )}
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Subject Overview</h2>
          <div className="space-y-3">
            {subjects.slice(0, 3).map(subject => (
              <SubjectCard key={subject} subject={subject} tasks={tasks} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}