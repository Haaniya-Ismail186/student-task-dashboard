import React from 'react';
import SubjectCard from './SubjectCard';

export default function SubjectsView({ subjects, tasks }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Registered Subjects</h1>
        <p className="text-sm text-gray-500">Track subject specific assignments and study targets.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {subjects.map(subject => (
          <SubjectCard key={subject} subject={subject} tasks={tasks} />
        ))}
      </div>
    </div>
  );
}