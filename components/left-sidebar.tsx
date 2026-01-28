'use client';

import {
  Cloud,
  Building2,
  Users,
  Calendar,
  DollarSign,
  FileText,
  Settings,
  MousePointer2,
  BarChart3,
  Target,
  Wrench,
  Mail,
  MessageSquare,
  ChevronRight
} from 'lucide-react';

export default function LeftSidebar() {
  return (
    <div className="w-16 bg-[#1e5245] flex flex-col items-center py-4 gap-6 ">
      <div className="w-10 h-10 bg-[#2d6b5a] flex items-center justify-center rounded-sm">
        <span className="text-white text-2xl font-bold">L</span>
      </div>

      <nav className="flex flex-col items-center gap-4 flex-1">
        <button className="text-[#87bcad] hover:text-white p-2 transition-colors">
          <Cloud size={20} />
        </button>
        <button className="text-[#87bcad] hover:text-white p-2 transition-colors">
          <Building2 size={20} />
        </button>
        <button className="text-[#87bcad] hover:text-white p-2 transition-colors">
          <Users size={20} />
        </button>
        <button className="text-[#87bcad] hover:text-white p-2 transition-colors">
          <Calendar size={20} />
        </button>
        <button className="text-[#87bcad] hover:text-white p-2 transition-colors">
          <DollarSign size={20} />
        </button>
        <button className="text-[#87bcad] hover:text-white p-2 transition-colors">
          <FileText size={20} />
        </button>
        <button className="text-[#87bcad] hover:text-white p-2 transition-colors">
          <Settings size={20} />
        </button>
        <button className="text-[#87bcad] hover:text-white p-2 transition-colors">
          <MousePointer2 size={20} />
        </button>
        <button className="text-[#87bcad] hover:text-white p-2 transition-colors">
          <Mail size={20} />
        </button>
        <button className="text-[#87bcad] hover:text-white p-2 transition-colors">
          <BarChart3 size={20} />
        </button>
        <button className="text-[#87bcad] hover:text-white p-2 transition-colors">
          <Target size={20} />
        </button>
        <button className="text-[#87bcad] hover:text-white p-2 transition-colors">
          <MessageSquare size={20} />
        </button>
        <button className="text-[#87bcad] hover:text-white p-2 transition-colors">
          <Wrench size={20} />
        </button>
      </nav>

      <button className="text-[#87bcad] hover:text-white p-2 transition-colors mt-auto">
        <ChevronRight size={20} />
      </button>
    </div>
  );
}
