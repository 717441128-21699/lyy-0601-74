export interface Invoice {
  id: string;
  invoiceNumber: string;
  supplier: string;
  totalAmount: number;
  invoiceDate: string;
  departmentId: string;
  departmentName?: string;
  projectId: string;
  projectName?: string;
  categoryId: string;
  categoryName?: string;
  status: 'pending' | 'verified' | 'classified' | 'matched' | 'approved' | 'rejected';
  reimbursableAmount: number;
  transactionId?: string;
  ocrConfidence: number;
  remarks: string;
  processingOpinion?: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  attachments: InvoiceAttachment[];
  hasAttachment: boolean;
}

export interface InvoiceAttachment {
  id: string;
  invoiceId: string;
  filePath: string;
  fileType: string;
  fileName: string;
  fileSize: number;
  createdAt: string;
  previewUrl?: string;
}

export interface Transaction {
  id: string;
  transactionNumber: string;
  amount: number;
  transactionDate: string;
  payee: string;
  purpose: string;
  status: 'pending' | 'matched' | 'unmatched';
  bankAccount: string;
  matchedInvoiceIds: string[];
  createdAt: string;
}

export interface MatchResult {
  invoiceId: string;
  transactionId: string;
  matchScore: number;
  amountMatch: boolean;
  dateMatch: boolean;
  supplierMatch: boolean;
  isRecommended: boolean;
}

export interface Department {
  id: string;
  name: string;
  code: string;
  parentId?: string;
}

export interface Project {
  id: string;
  name: string;
  code: string;
  startDate?: string;
  endDate?: string;
  budget: number;
  departmentId: string;
}

export interface ExpenseCategory {
  id: string;
  name: string;
  parentId?: string;
  reimbursementRate: number;
  singleLimit?: number;
  monthlyLimit?: number;
}

export interface ReimbursementRule {
  id: string;
  name: string;
  description: string;
  ruleType: 'reimbursement_rate' | 'single_limit' | 'monthly_limit' | 'approval_flow';
  categoryId: string;
  categoryName?: string;
  value: number;
  conditions: RuleCondition[];
  isActive: boolean;
  priority: number;
  createdAt: string;
  updatedAt: string;
}

export interface RuleCondition {
  id: string;
  field: string;
  operator: 'equals' | 'not_equals' | 'greater_than' | 'less_than' | 'contains' | 'not_contains';
  value: string;
}

export interface ExceptionItem {
  id: string;
  type: 'duplicate' | 'missing_attachment' | 'amount_exceed' | 'date_abnormal' | 'unmatched';
  level: 'warning' | 'error' | 'info';
  invoiceId: string;
  invoice?: Invoice;
  description: string;
  resolved: boolean;
  resolvedAt?: string;
  resolvedBy?: string;
  resolution?: string;
  createdAt: string;
}

export interface OperationLog {
  id: string;
  userId: string;
  userName: string;
  action: string;
  actionName: string;
  targetType: string;
  targetId: string;
  targetName?: string;
  detail: string;
  createdAt: string;
}

export interface User {
  id: string;
  username: string;
  realName: string;
  role: 'admin' | 'operator';
}

export interface ImportFile {
  id: string;
  file: File;
  name: string;
  size: number;
  type: 'image' | 'excel' | 'pdf' | 'other';
  status: 'pending' | 'processing' | 'success' | 'error';
  progress: number;
  error?: string;
  invoiceId?: string;
}

export interface OCRResult {
  invoiceNumber?: string;
  supplier?: string;
  totalAmount?: number;
  invoiceDate?: string;
  confidence: number;
  rawText: string;
}

export interface StatisticsData {
  totalInvoices: number;
  totalAmount: number;
  totalReimbursable: number;
  pendingCount: number;
  verifiedCount: number;
  classifiedCount: number;
  matchedCount: number;
  exceptionCount: number;
  approvedCount: number;
  rejectedCount: number;
}

export interface MonthlySummary {
  month: string;
  totalAmount: number;
  reimbursableAmount: number;
  invoiceCount: number;
  departmentBreakdown: { departmentId: string; departmentName: string; amount: number }[];
  categoryBreakdown: { categoryId: string; categoryName: string; amount: number }[];
}

export interface ApprovalItem {
  id: string;
  invoiceId: string;
  invoiceNumber: string;
  supplier: string;
  totalAmount: number;
  reimbursableAmount: number;
  departmentName: string;
  projectName: string;
  categoryName: string;
  invoiceDate: string;
  status: 'pending_approval' | 'approved' | 'rejected';
  approver?: string;
  approvalDate?: string;
  approvalComment?: string;
  submittedAt: string;
}

export type PageType = 
  | 'dashboard'
  | 'import' 
  | 'verify' 
  | 'classify' 
  | 'match' 
  | 'exception' 
  | 'report' 
  | 'settings';
