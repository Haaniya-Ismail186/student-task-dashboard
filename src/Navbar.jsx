import React from 'react';
import { BookOpen, Menu, X } from 'lucide-react';

export default function Navbar({ mobileMenuOpen, setMobileMenuOpen }) {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
      <div className="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-gray-600 rounded-lg md:hidden hover:bg-gray-100"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <div className="flex items-center gap-2 text-slate-900 font-bold text-xl">
            <div className="p-2 bg-slate-900 text-white rounded-lg">
              <BookOpen size={20} />
            </div>
            <span>StudySpace</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-semibold text-gray-800">Alex Johnson</p>
            <p className="text-xs text-gray-500">Computer Science</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-slate-900 text-white font-bold flex items-center justify-center">
            AJ
          </div>
        </div>
      </div>
    </header>
  );
}