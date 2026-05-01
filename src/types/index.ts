// Auth
export interface AuthUser {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  profileImage?: string;
}

// Invoices
export interface InvoiceLineItem {
  id?: string;
  description: string;
  quantity: number;
  unitPrice: number;
  amount: number;
}

export interface InvoiceData {
  id?: string;
  clientId: string;
  invoiceNumber: string;
  issueDate: Date;
  dueDate: Date;
  amount: number;
  tax: number;
  currency: string;
  status: 'DRAFT' | 'SENT' | 'OVERDUE' | 'PAID' | 'CANCELLED';
  lineItems: InvoiceLineItem[];
  notes?: string;
  pdfUrl?: string;
}

// Clients
export interface ClientData {
  id?: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  address?: string;
  notes?: string;
  preferredCurrency?: string;
}

// API responses
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// Dashboard stats
export interface DashboardStats {
  totalOutstanding: number;
  overdueCount: number;
  paidThisMonth: number;
  remindersSentCount: number;
  totalRevenue: number;
  averagePaymentDays: number;
}

// Chart data
export interface ChartDataPoint {
  date: string;
  amount: number;
}

// Pagination
export interface PaginationParams {
  page: number;
  limit: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
