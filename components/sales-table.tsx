'use client';

import { useState } from 'react';
import { Check, X, CheckCircle2, ArrowUpDown, Plus, Trash2, Filter, Upload, RefreshCw } from 'lucide-react';
import { Sale } from '@/lib/supabase';
import { format } from 'date-fns';

interface SalesTableProps {
  sales: Sale[];
}

export default function SalesTable({ sales }: SalesTableProps) {
  const [selectedSales, setSelectedSales] = useState<string[]>([]);

  const toggleSale = (id: string) => {
    setSelectedSales(prev =>
      prev.includes(id) ? prev.filter(saleId => saleId !== id) : [...prev, id]
    );
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Open':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs text-green-700">
            <span className="w-4 h-4 flex items-center justify-center bg-green-100 rounded-full">
              <span className="w-2 h-2 bg-green-600 rounded-full"></span>
            </span>
            Open
          </span>
        );
      case 'Lost':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs text-red-700">
            <X className="w-4 h-4 text-red-600" />
            Lost
          </span>
        );
      case 'Sold':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs text-green-700">
            <CheckCircle2 className="w-4 h-4 text-green-600" />
            Sold
          </span>
        );
      case 'Stalled':
        return (
          <span className="inline-flex items-center gap-1.5 text-xs text-orange-700">
            <span className="w-4 h-4 flex items-center justify-center bg-orange-100 rounded-full">
              <span className="w-2 h-2 bg-orange-600"></span>
            </span>
            Stalled
          </span>
        );
      default:
        return null;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Open':
        return 'bg-green-50';
      case 'Lost':
        return 'bg-red-50';
      case 'Sold':
        return 'bg-green-50';
      case 'Stalled':
        return 'bg-orange-50';
      default:
        return '';
    }
  };

  return (
    <div className="bg-white">
      <div className="border-b border-gray-200">
        <div className="flex">
          <button className="px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
            Activities
          </button>
          <button className="px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
            Contacts
          </button>
          <button className="px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
            Projects
          </button>
          <button className="px-6 py-3 text-sm font-medium text-teal-700 border-b-2 border-teal-700 bg-green-50 transition-colors">
            Sales
          </button>
          <button className="px-6 py-3 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
            Requests
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="w-12 px-4 py-3"></th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600">Status</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600">Sale date</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600">Amount</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600">
                <button className="flex items-center gap-1 hover:text-gray-900">
                  Stage
                  <ArrowUpDown size={14} />
                </button>
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600">Next activity</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-600">Sale name</th>
            </tr>
          </thead>
          <tbody>
            {sales.map((sale) => (
              <tr
                key={sale.id}
                className={`border-b border-gray-200 hover:bg-gray-50 transition-colors ${getStatusColor(sale.status)}`}
              >
                <td className="px-4 py-3">
                  <input
                    type="checkbox"
                    checked={selectedSales.includes(sale.id)}
                    onChange={() => toggleSale(sale.id)}
                    className="w-4 h-4 rounded border-gray-300 text-teal-600 focus:ring-teal-500"
                  />
                </td>
                <td className="px-4 py-3">
                  {getStatusIcon(sale.status)}
                </td>
                <td className="px-4 py-3 text-sm text-gray-900">
                  {sale.sale_date ? format(new Date(sale.sale_date), 'dd/MM/yyyy') : '-'}
                </td>
                <td className="px-4 py-3 text-sm text-gray-900">
                  {sale.amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </td>
                <td className="px-4 py-3 text-sm text-gray-900">
                  {sale.stage} ({sale.stage_percentage}%)
                </td>
                <td className="px-4 py-3 text-sm text-gray-900">
                  {sale.next_activity ? format(new Date(sale.next_activity), 'dd/MM/yyyy') : '-'}
                </td>
                <td className="px-4 py-3 text-sm text-gray-900">
                  {sale.name}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200">
        <div className="flex items-center gap-2">
          <button className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm text-orange-600 hover:bg-orange-50 rounded transition-colors">
            <Plus size={16} />
            Add
          </button>
          <button className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm text-orange-600 hover:bg-orange-50 rounded transition-colors">
            <Trash2 size={16} />
            Delete
          </button>
          <button className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm text-orange-600 hover:bg-orange-50 rounded transition-colors">
            <Filter size={16} />
            Filter
          </button>
          <button className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm text-orange-600 hover:bg-orange-50 rounded transition-colors">
            <Upload size={16} />
            Export
          </button>
        </div>

        <button className="p-1.5 hover:bg-gray-100 rounded transition-colors">
          <RefreshCw size={16} className="text-gray-600" />
        </button>
      </div>
    </div>
  );
}
