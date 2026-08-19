import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import DashboardView from './DashboardView';
import TasksView from './TasksView';
import SubjectsView from './SubjectsView';
import ProfileView from './ProfileView';

const INITIAL_SUBJECTS = ['Web Development', 'JavaScript', 'React', 'Database', 'English', 'Mathematics'];

const INITIAL_TASKS = [
  { id: 1, title: 'Complete React components practice', subject: 'React', priority: 'High', dueDate: new Date().toISOString().split('T')[0], completed: false },
  { id: 2, title: 'Study JavaScript array methods', subject: 'JavaScript', priority: 'Medium', dueDate: new Date().toISOString().split('T')[0], completed: true },
  { id: 3, title: 'Create responsive Tailwind layout', subject: 'Web Development', priority: 'High', dueDate: '2026-08-20', completed: false },
  { id: 4, title: 'Practice Git commands', subject: 'Web Development', priority: 'Low', dueDate: '2026-08-21', completed: true },
  { id: 5, title: 'Complete database assignment', subject: 'Database', priority: 'High', dueDate: '2026-08-22', completed: false },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showAddForm, setShowAddForm] = useState(false);
  const [toast, setToast] = useState('');

  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem('study_dashboard_tasks');
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });

  useEffect(() => {
    localStorage.setItem('study_dashboard_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3000);
  };

  const handleAddTask = (newTask) => {
    const task = { ...newTask, id: Date.now() };
    setTasks([task, ...tasks]);
    showToast('Task added successfully!');
  };

  const handleToggleComplete = (id) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const handleDeleteTask = (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setTasks(tasks.filter(t => t.id !== id));
      showToast('Task removed.');
    }
  };

  const handleQuickAdd = () => {
    setActiveTab('tasks');
    setShowAddForm(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      <Navbar mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />

      {toast && (
        <div className="fixed bottom-4 right-4 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-lg shadow-lg text-sm font-medium animate-bounce">
          {toast}
        </div>
      )}

      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {activeTab === 'dashboard' && (
            <DashboardView 
              tasks={tasks} 
              subjects={INITIAL_SUBJECTS} 
              onToggleComplete={handleToggleComplete}
              onDeleteTask={handleDeleteTask}
              onQuickAdd={handleQuickAdd}
            />
          )}

          {activeTab === 'tasks' && (
            <TasksView 
              tasks={tasks} 
              subjects={INITIAL_SUBJECTS} 
              onAddTask={handleAddTask}
              onToggleComplete={handleToggleComplete}
              onDeleteTask={handleDeleteTask}
              showAddForm={showAddForm}
              setShowAddForm={setShowAddForm}
            />
          )}

          {activeTab === 'subjects' && (
            <SubjectsView subjects={INITIAL_SUBJECTS} tasks={tasks} />
          )}

          {activeTab === 'profile' && (
            <ProfileView />
          )}
        </main>
      </div>
    </div>
  );
}
