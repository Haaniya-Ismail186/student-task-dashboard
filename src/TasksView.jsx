import React, { useState } from 'react';
import TaskCard from './TaskCard';
import TaskForm from './TaskForm';
import { Search, Plus } from 'lucide-react';

export default function TasksView({ tasks, subjects, onAddTask, onToggleComplete, onDeleteTask, showAddForm, setShowAddForm }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(search.toLowerCase()) ||
                          task.subject.toLowerCase().includes(search.toLowerCase());
    
    if (!matchesSearch) return false;

    if (filter === 'Completed') return task.completed;
    if (filter === 'Pending') return !task.completed;
    if (filter === 'High Priority') return task.priority === 'High';

    return true;
  });

  const filterButtons = ['All', 'Pending', 'Completed', 'High Priority'];

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Task Management</h1>
          <p className="text-sm text-gray-500">Filter, search, and organize your daily work.</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors self-start sm:self-auto"
        >
          <Plus size={18} />
          {showAddForm ? 'Close Form' : 'New Task'}
        </button>
      </div>

      {showAddForm && (
        <TaskForm 
          subjects={subjects} 
          onAddTask={(task) => {
            onAddTask(task);
            setShowAddForm(false);
          }} 
          onCancel={() => setShowAddForm(false)}
        />
      )}

      <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-2.5 text-gray-400" />
          <input
            type="text"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg bg-white text-sm focus:outline-none focus:ring-2 focus:ring-slate-900"
          />
        </div>

        <div className="flex flex-wrap gap-1 bg-gray-100 p-1 rounded-lg">
          {filterButtons.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors ${
                filter === f ? 'bg-white text-slate-900 shadow-sm' : 'text-gray-600 hover:text-slate-900'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {filteredTasks.length === 0 ? (
        <div className="bg-white p-12 text-center rounded-xl border border-gray-200 text-gray-500 space-y-2">
          <p className="font-semibold text-slate-800">No tasks found</p>
          <p className="text-sm">Try tweaking your search term or active filters.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {filteredTasks.map(task => (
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
  );
}