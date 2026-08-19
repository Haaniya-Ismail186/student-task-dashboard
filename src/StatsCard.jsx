import React from 'react';

export default function StatsCard({ title, value, icon: Icon, colorClass }) {
  return (
    <div className="bg-white p-5 rounded-xl border border-gray-200 shadow-sm flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-gray-500">{title}</p>
        <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
      </div>
      <div className={`p-3 rounded-lg text-white ${colorClass}`}>
        <Icon size={22} />
      </div>
    </div>
  );
}