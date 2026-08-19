import React from 'react';
import { User, Mail, Shield } from 'lucide-react';

export default function ProfileView() {
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Student Profile</h1>
        <p className="text-sm text-gray-500">Manage your credentials and academic settings.</p>
      </div>

      <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6">
        <div className="flex items-center gap-4 border-b pb-6">
          <div className="w-16 h-16 rounded-full bg-slate-900 text-white font-bold text-xl flex items-center justify-center">
            AJ
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900">Alex Johnson</h2>
            <p className="text-sm text-gray-500">Computer Science Undergraduate</p>
          </div>
        </div>

        <div className="space-y-4 text-sm">
          <div className="flex items-center gap-3 text-gray-700">
            <Mail size={18} className="text-gray-400" />
            <span>alex.johnson@university.edu</span>
          </div>
          <div className="flex items-center gap-3 text-gray-700">
            <User size={18} className="text-gray-400" />
            <span>Student ID: CS-2026-8941</span>
          </div>
          <div className="flex items-center gap-3 text-gray-700">
            <Shield size={18} className="text-gray-400" />
            <span>Semester: 5th Semester</span>
          </div>
        </div>
      </div>
    </div>
  );
}