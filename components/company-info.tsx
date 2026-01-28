'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Company } from '@/lib/supabase';
import { format } from 'date-fns';

interface CompanyInfoProps {
  company: Company;
}

export default function CompanyInfo({ company }: CompanyInfoProps) {
  return (
    <div className="bg-white px-6 py-4 border-b border-gray-200">
      <div className="grid grid-cols-2 gap-x-12 gap-y-3">
        <div className="flex">
          <span className="text-sm text-gray-600 w-32">Postal:</span>
          <span className="text-sm text-blue-600 hover:underline cursor-pointer flex-1">
            {company.postal_address}
          </span>
        </div>

        <div className="flex">
          <span className="text-sm text-gray-600 w-32">Category:</span>
          <span className="text-sm text-gray-900 flex-1">{company.category}</span>
        </div>

        <div className="flex">
          <span className="text-sm text-gray-600 w-32">Country:</span>
          <span className="text-sm text-gray-900 flex-1">{company.country}</span>
        </div>

        <div className="flex">
          <span className="text-sm text-gray-600 w-32">Code:</span>
          <span className="text-sm text-gray-900 flex-1">{company.code}</span>
        </div>

        <div className="flex">
          <span className="text-sm text-gray-600 w-32">Phone:</span>
          <span className="text-sm text-blue-600 hover:underline cursor-pointer flex-1">
            {company.phone} <span className="text-gray-600">{company.phone_label}</span>
          </span>
        </div>

        <div className="flex">
          <span className="text-sm text-gray-600 w-32">Number:</span>
          <span className="text-sm text-gray-900 flex-1">{company.number}</span>
        </div>

        <div className="flex">
          <span className="text-sm text-gray-600 w-32">Webbadress:</span>
          <span className="text-sm text-blue-600 hover:underline cursor-pointer flex-1">
            {company.email}
          </span>
        </div>

        <div className="flex">
          <span className="text-sm text-gray-600 w-32">VAT No.:</span>
          <span className="text-sm text-gray-900 flex-1">{company.vat_number}</span>
        </div>

        <div className="flex">
          <span className="text-sm text-gray-600 w-32">E-mail:</span>
          <span className="text-sm text-blue-600 hover:underline cursor-pointer flex-1">
            {company.website}
          </span>
        </div>

        <div className="flex">
          <span className="text-sm text-gray-600 w-32">Business:</span>
          <span className="text-sm text-gray-900 flex-1">{company.business_type}</span>
        </div>
      </div>

      <div className="flex items-center justify-between mt-4">
        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={company.stop_contact}
              readOnly
              className="w-4 h-4 rounded border-gray-300 text-teal-600 focus:ring-teal-500"
            />
            <span className="text-sm text-gray-700">Stop</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={company.no_mailings}
              readOnly
              className="w-4 h-4 rounded border-gray-300 text-teal-600 focus:ring-teal-500"
            />
            <span className="text-sm text-gray-700">No mailings</span>
          </label>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-xs text-gray-500">
            Updated: {format(new Date(company.updated_at), 'dd/MM/yyyy')} {company.updated_by}
          </span>
          <div className="flex items-center gap-1">
            <button className="p-1 hover:bg-gray-100 rounded">
              <ChevronLeft size={16} />
            </button>
            <button className="p-1 hover:bg-gray-100 rounded">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
