export type Role = "hr" | "area_manager" | "store_manager" | "admin";

export interface Profile {
  id: string;
  full_name: string | null;
  role: Role;
  store_id: string | null;
}

export interface Store {
  id: string;
  name: string;
  code: string | null;
  area: string | null;
}

export interface Employee {
  id: string;
  first_name: string;
  last_name: string;
  employee_code: string | null;
  role: string | null;
  store_id: string | null;
  email: string | null;
  phone: string | null;
  status: string | null;
  contract_end_date: string | null; // ISO date string
}

export interface Supplier {
  id: string;
  name: string;
  category: string | null;
  status: string | null;
  notes: string | null;
}

export interface SupplierContact {
  id: string;
  supplier_id: string;
  contact_name: string;
  role: string | null;
  email: string | null;
  phone: string | null;
}

export interface OrderForm {
  id: string;
  supplier_id: string;
  name: string;
  file_path: string; // path o URL in Supabase Storage
  version: string | null;
  uploaded_at: string | null; // ISO datetime
}

export interface EmployeeDocument {
  id: string;
  employee_id: string;
  doc_type: "contratto" | "proroga" | "policy" | "altro";
  title: string;
  file_path: string; // path o URL in Supabase Storage
  uploaded_by: string | null;
  uploaded_at: string | null;
  valid_from: string | null;
  valid_to: string | null;
}
