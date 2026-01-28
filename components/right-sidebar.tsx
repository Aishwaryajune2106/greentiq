'use client';

import { Target } from 'lucide-react';
import { Sale, Activity, Stakeholder } from '@/lib/supabase';
import { format } from 'date-fns';

interface RightSidebarProps {
  sale: Sale | null;
  activities: Activity[];
  stakeholders: Stakeholder[];
  companyName: string;
}

export default function RightSidebar({ sale, activities, stakeholders, companyName }: RightSidebarProps) {
  if (!sale) {
    return (
      <div className="w-80 bg-gray-50 border-l border-gray-200 p-6">
        <p className="text-sm text-gray-500">Select a sale to view details</p>
      </div>
    );
  }

  return (
    <div className="w-80 bg-gray-50 border-l border-gray-200 flex flex-col">
      <div className="p-6 space-y-6 flex-1 overflow-y-auto">
        <div className="text-xs text-gray-500 font-medium tracking-wider">PREVIEW</div>

        <div>
          <div className="flex items-start gap-2 mb-3">
            <Target className="text-teal-600 mt-1" size={20} />
            <div>
              <h2 className="text-base font-semibold text-blue-600 hover:underline cursor-pointer">
                {sale.name}
              </h2>
              <p className="text-xl font-bold text-gray-900 mt-1">
                {sale.amount.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })} EUR
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-2.5">
          <div className="flex">
            <span className="text-xs text-gray-600 w-24">Company:</span>
            <span className="text-xs text-blue-600 hover:underline cursor-pointer flex-1">
              {companyName}
            </span>
          </div>
          <div className="flex">
            <span className="text-xs text-gray-600 w-24">Contact:</span>
            <span className="text-xs text-blue-600 hover:underline cursor-pointer flex-1">
              {sale.contact_person}
            </span>
          </div>
          <div className="flex">
            <span className="text-xs text-gray-600 w-24">Sale date:</span>
            <span className="text-xs text-gray-900 flex-1">
              {sale.sale_date ? format(new Date(sale.sale_date), 'dd/MM/yyyy') : '-'}
            </span>
          </div>
          <div className="flex">
            <span className="text-xs text-gray-600 w-24">Owner:</span>
            <span className="text-xs text-gray-900 flex-1">{sale.owner}</span>
          </div>
          <div className="flex">
            <span className="text-xs text-gray-600 w-24">Sale type:</span>
            <span className="text-xs text-gray-900 flex-1">{sale.sale_type}</span>
          </div>
          <div className="flex">
            <span className="text-xs text-gray-600 w-24">Status:</span>
            <span className="text-xs text-gray-900 flex-1">
              {sale.status} ({sale.stage_percentage}%)
            </span>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Activities</h3>
          <div className="space-y-2">
            {activities.map((activity) => (
              <div key={activity.id} className="flex gap-2 text-xs">
                <span className="text-gray-600 whitespace-nowrap">
                  {format(new Date(activity.activity_date), 'dd/MM/yyyy')}
                </span>
                <span className="text-blue-600 hover:underline cursor-pointer">
                  {activity.title}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-gray-900 mb-3">Stakeholders</h3>
          <div className="space-y-2">
            {stakeholders.map((stakeholder) => (
              <div key={stakeholder.id} className="text-xs text-gray-900">
                {stakeholder.name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
