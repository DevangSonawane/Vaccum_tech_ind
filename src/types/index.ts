// User & Authentication Types
export type UserRole = 'super_admin' | 'office_staff' | 'technician';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  status: 'active' | 'inactive';
  avatar?: string;
  createdAt: string;
  lastLogin?: string;
}

// Technician Types
export type TechnicianStatus = 'available' | 'on_job' | 'off_duty' | 'inactive';

export interface Technician {
  id: string;
  name: string;
  phone: string;
  email: string;
  avatar?: string;
  skills: string[];
  status: TechnicianStatus;
  joiningDate: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  notes?: string;
}

// Client Types
export type AMCStatus = 'active' | 'expired' | 'none';

export interface Client {
  id: string;
  companyName: string;
  contactPerson: string;
  phone: string;
  alternatePhone?: string;
  email: string;
  address: {
    street: string;
    city: string;
    state: string;
    pin: string;
  };
  gstin?: string;
  equipment: string[];
  notes?: string;
  amcStatus: AMCStatus;
  totalJobs: number;
  createdAt: string;
}

// Job Types
export type JobStatus = 'raised' | 'assigned' | 'in_progress' | 'completed' | 'closed';
export type JobPriority = 'high' | 'medium' | 'low';
export type JobType = 'repair' | 'service' | 'installation' | 'amc_visit' | 'inspection' | 'emergency';

export interface Job {
  id: string;
  jobId: string;
  title: string;
  clientId: string;
  clientName: string;
  technicianId?: string;
  technicianName?: string;
  type: JobType;
  priority: JobPriority;
  status: JobStatus;
  scheduledDate?: string;
  scheduledTime?: string;
  dueDate?: string;
  location: string;
  equipment?: string;
  description: string;
  internalNotes?: string;
  attachments?: string[];
  createdAt: string;
  updatedAt: string;
  createdBy: string;
}

// Service Report Types
export type ReportStatus = 'draft' | 'submitted' | 'reviewed' | 'approved';

export interface ReportReading {
  parameter: string;
  expectedValue: string;
  actualValue: string;
  status: 'ok' | 'needs_attention' | 'critical';
}

export interface ReportPart {
  name: string;
  partNo: string;
  quantity: number;
  unit: string;
}

export interface ServiceReport {
  id: string;
  reportId: string;
  jobId: string;
  clientId: string;
  clientName: string;
  technicianId: string;
  technicianName: string;
  siteAddress: string;
  date: string;
  equipmentDetails: {
    name: string;
    modelSerial: string;
    installationDate?: string;
    lastServiceDate?: string;
  };
  observations: string[];
  readings: ReportReading[];
  workDone: string;
  partsReplaced: ReportPart[];
  recommendations: string;
  images: string[];
  technicianRemarks: string;
  customerName?: string;
  customerSignature?: string;
  customerSignDate?: string;
  status: ReportStatus;
  createdAt: string;
  updatedAt: string;
}

// Image Gallery Types
export interface GalleryImage {
  id: string;
  url: string;
  thumbnail: string;
  jobId?: string;
  clientId?: string;
  technicianId?: string;
  caption?: string;
  tags: string[];
  uploadedAt: string;
  uploadedBy: string;
}

// Quotation Types
export type QuotationStatus = 'draft' | 'sent' | 'accepted' | 'rejected' | 'expired';

export interface QuotationItem {
  srNo: number;
  description: string;
  hsnCode?: string;
  quantity: number;
  unit: string;
  rate: number;
  gstPercent: number;
  amount: number;
}

export interface Quotation {
  id: string;
  quotationNo: string;
  clientId: string;
  clientName: string;
  clientAddress: string;
  clientGstin?: string;
  date: string;
  validUntil: string;
  items: QuotationItem[];
  subtotal: number;
  cgst: number;
  sgst: number;
  total: number;
  termsConditions: string;
  paymentTerms: string;
  notes?: string;
  status: QuotationStatus;
  createdAt: string;
  updatedAt: string;
}

// AMC Types
export interface AMCVisit {
  visitNo: number;
  scheduledDate: string;
  actualDate?: string;
  technicianId?: string;
  technicianName?: string;
  reportId?: string;
  status: 'scheduled' | 'completed' | 'overdue';
}

export interface AMCContract {
  id: string;
  amcId: string;
  clientId: string;
  clientName: string;
  equipment: string;
  startDate: string;
  endDate: string;
  visitsPerYear: number;
  amcValue: number;
  terms?: string;
  assignedTechnicianId?: string;
  assignedTechnicianName?: string;
  visits: AMCVisit[];
  status: 'active' | 'expiring_soon' | 'expired';
  createdAt: string;
}

// Attendance Types
export type AttendanceStatus = 'present' | 'absent' | 'half_day' | 'leave';

export interface AttendanceRecord {
  id: string;
  technicianId: string;
  technicianName: string;
  date: string;
  status: AttendanceStatus;
  checkInTime?: string;
  checkOutTime?: string;
  notes?: string;
}

// Notification Types
export interface NotificationTrigger {
  id: string;
  event: string;
  enabled: boolean;
  notifyClient: boolean;
  notifyTechnician: boolean;
  notifyAdmin: boolean;
  emailTemplate?: EmailTemplate;
}

export interface EmailTemplate {
  subject: string;
  body: string;
}

// Audit Log Types
export type AuditAction = 'created' | 'updated' | 'deleted' | 'status_changed' | 'login' | 'logout';

export interface AuditLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  action: AuditAction;
  entityType: string;
  entityId: string;
  entityName: string;
  details?: string;
  before?: Record<string, any>;
  after?: Record<string, any>;
}

// Dashboard Types
export interface DashboardStats {
  totalActiveJobs: number;
  jobsCompletedThisMonth: number;
  totalClients: number;
  amcRenewalsDue: number;
  techniciansOnJob: number;
}

export interface JobStatusCount {
  status: JobStatus;
  count: number;
}

export interface JobTypeCount {
  type: JobType;
  count: number;
}

// Filter Types
export interface JobFilters {
  search?: string;
  status?: JobStatus[];
  technicianId?: string;
  clientId?: string;
  priority?: JobPriority[];
  dateFrom?: string;
  dateTo?: string;
}

export interface ClientFilters {
  search?: string;
  amcStatus?: AMCStatus[];
  city?: string;
}

export interface TechnicianFilters {
  search?: string;
  status?: TechnicianStatus[];
  skill?: string;
}
