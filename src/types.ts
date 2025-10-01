export interface User {
  id: number;
  email: string;
  name: string;
  role: 'STUDENT' | 'TUTOR' | 'HOD' | 'ADMIN';
  department: string;
  roll_number?: string;
  year_of_study?: number;
  phone?: string;
}

export interface CertificateRequest {
  id: number;
  student_id: number;
  purpose: string;
  reason: string;
  semester: string;
  cgpa: number;
  status: 'PENDING_TUTOR' | 'PENDING_HOD' | 'PENDING_ADMIN' | 'APPROVED' | 'REJECTED';
  tutor_approval: boolean;
  tutor_approved_by?: number;
  tutor_approved_at?: string;
  tutor_comments?: string;
  hod_approval: boolean;
  hod_approved_by?: number;
  hod_approved_at?: string;
  hod_comments?: string;
  admin_approval: boolean;
  admin_approved_by?: number;
  admin_approved_at?: string;
  admin_comments?: string;
  certificate_number?: string;
  created_at: string;
  updated_at: string;
  student_name?: string;
  student_email?: string;
  student_department?: string;
  roll_number?: string;
  tutor_name?: string;
  hod_name?: string;
  admin_name?: string;
}