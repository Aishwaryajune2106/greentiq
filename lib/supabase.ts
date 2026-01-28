import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Company = {
  id: string;
  name: string;
  department: string | null;
  logo_url: string | null;
  postal_address: string | null;
  country: string | null;
  phone: string | null;
  phone_label: string | null;
  email: string | null;
  website: string | null;
  category: string | null;
  code: string | null;
  number: string | null;
  vat_number: string | null;
  business_type: string | null;
  stop_contact: boolean;
  no_mailings: boolean;
  updated_at: string;
  updated_by: string | null;
  created_at: string;
};

export type Sale = {
  id: string;
  company_id: string;
  name: string;
  status: string;
  sale_date: string | null;
  amount: number;
  stage: string | null;
  stage_percentage: number;
  next_activity: string | null;
  owner: string | null;
  contact_person: string | null;
  sale_type: string | null;
  created_at: string;
};

export type Activity = {
  id: string;
  company_id: string;
  sale_id: string | null;
  activity_date: string;
  title: string;
  description: string | null;
  activity_type: string | null;
  created_at: string;
};

export type Stakeholder = {
  id: string;
  company_id: string;
  name: string;
  role: string | null;
  created_at: string;
};
