'use client';

import { useEffect, useState } from 'react';
import LeftSidebar from '@/components/left-sidebar';
import TopHeader from '@/components/top-header';
import CompanyHeader from '@/components/company-header';
import CompanyInfo from '@/components/company-info';
import SalesTable from '@/components/sales-table';
import RightSidebar from '@/components/right-sidebar';
import { supabase, Company, Sale, Activity, Stakeholder } from '@/lib/supabase';

export default function Home() {
  const [company, setCompany] = useState<Company | null>(null);
  const [sales, setSales] = useState<Sale[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [stakeholders, setStakeholders] = useState<Stakeholder[]>([]);
  const [selectedSale, setSelectedSale] = useState<Sale | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const { data: companyData } = await supabase
          .from('companies')
          .select('*')
          .eq('code', 'SUPERCO')
          .maybeSingle();

        if (companyData) {
          setCompany(companyData);

          const { data: salesData } = await supabase
            .from('sales')
            .select('*')
            .eq('company_id', companyData.id)
            .order('sale_date', { ascending: false });

          if (salesData) {
            setSales(salesData);
            if (salesData.length > 0) {
              setSelectedSale(salesData[0]);
            }
          }

          const { data: activitiesData } = await supabase
            .from('activities')
            .select('*')
            .eq('company_id', companyData.id)
            .order('activity_date', { ascending: false });

          if (activitiesData) {
            setActivities(activitiesData);
          }

          const { data: stakeholdersData } = await supabase
            .from('stakeholders')
            .select('*')
            .eq('company_id', companyData.id);

          if (stakeholdersData) {
            setStakeholders(stakeholdersData);
          }
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  if (!company) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="text-gray-500">Company not found</div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-100">
      <LeftSidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <TopHeader />

        <div className="flex-1 flex overflow-hidden">
          <div className="flex-1 flex flex-col overflow-y-auto">
            <CompanyHeader company={company} />
            <CompanyInfo company={company} />
            <SalesTable sales={sales} />
          </div>

          <RightSidebar
            sale={selectedSale}
            activities={activities}
            stakeholders={stakeholders}
            companyName={company.name}
          />
        </div>
      </div>
    </div>
  );
}
