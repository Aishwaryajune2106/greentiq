'use client';

import { Star, Edit, MoreVertical, AlignJustify, DollarSign, FileText, CreditCard, Plus, ChevronDown } from 'lucide-react';
import { Company } from '@/lib/supabase';

interface CompanyHeaderProps {
  company: Company;
}

export default function CompanyHeader({ company }: CompanyHeaderProps) {
  return (
    <div className="bg-white border-b border-gray-200 px-6 py-4">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
            <div className="w-10 h-10 border-2 border-white rounded-md flex items-center justify-center">
              <div className="w-6 h-6 border-2 border-white rounded-sm"></div>
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-semibold text-gray-900">{company.name}</h1>
              <button className="text-gray-400 hover:text-yellow-500 transition-colors">
                <Star size={20} />
              </button>
            </div>
            <p className="text-sm text-gray-600 mt-0.5">{company.department}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="p-2 bg-orange-500 hover:bg-orange-600 text-white rounded-md transition-colors">
            <Edit size={18} />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-md transition-colors">
            <MoreVertical size={18} />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-4">
        <button className="px-4 py-2 bg-[#d4e8e2] text-[#1e5245] rounded-full text-sm font-medium">
          Company
        </button>
        <button className="px-4 py-2 hover:bg-gray-100 text-gray-700 rounded-full text-sm font-medium transition-colors">
          More
        </button>
        <button className="px-4 py-2 hover:bg-gray-100 text-gray-700 rounded-full text-sm font-medium transition-colors">
          Interest
        </button>
        <button className="px-4 py-2 hover:bg-gray-100 text-gray-700 rounded-full text-sm font-medium transition-colors">
          Note
        </button>
        <button className="px-4 py-2 hover:bg-gray-100 text-gray-700 rounded-full text-sm font-medium transition-colors">
          Market data
        </button>
        <button className="px-4 py-2 hover:bg-gray-100 text-gray-700 rounded-full text-sm font-medium transition-colors">
          Misc
        </button>

        <div className="ml-auto flex items-center gap-2">
          <button className="p-2 hover:bg-gray-100 rounded-md transition-colors">
            <AlignJustify size={18} />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-md transition-colors">
            <DollarSign size={18} />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-md transition-colors">
            <FileText size={18} />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-md transition-colors">
            <CreditCard size={18} />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-md transition-colors">
            <Plus size={18} />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-md transition-colors">
            <ChevronDown size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
