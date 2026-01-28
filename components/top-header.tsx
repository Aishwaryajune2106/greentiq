'use client';

import { Search, Bell, User, Menu, Maximize2, ChevronDown, AlignJustify } from 'lucide-react';

export default function TopHeader() {
  return (
    <div className="h-14 bg-white border-b border-gray-200 flex items-center px-4 gap-4">
      <div className="flex items-center gap-2">
        <button className="flex items-center gap-2 px-3 py-1.5 text-sm hover:bg-gray-50 rounded">
          <AlignJustify size={16} />
          <span>New</span>
          <ChevronDown size={14} />
        </button>
        <button className="p-1.5 hover:bg-gray-50 rounded">
          <Menu size={18} />
        </button>
      </div>

      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search for anything"
            className="w-full pl-10 pr-4 py-1.5 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="flex items-center gap-4 ml-auto">
        <button className="relative p-1.5 hover:bg-gray-50 rounded">
          <Bell size={20} />
          <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
            3
          </span>
        </button>
        <button className="p-1.5 hover:bg-gray-50 rounded">
          <User size={20} />
        </button>
        <button className="p-1.5 hover:bg-gray-50 rounded">
          <Menu size={20} />
        </button>
        <span className="text-sm text-gray-700">Help</span>
        <button className="p-1.5 hover:bg-gray-50 rounded">
          <Maximize2 size={18} />
        </button>
      </div>
    </div>
  );
}
