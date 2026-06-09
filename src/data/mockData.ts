import { Invoice, Transaction, Department, Project, ExpenseCategory, ReimbursementRule, ExceptionItem, OperationLog, User, StatisticsData, MonthlySummary, ApprovalItem } from '../types';
import dayjs from 'dayjs';

const generateId = () => Math.random().toString(36).substring(2, 9);

export const mockDepartments: Department[] = [
  { id: 'dept001', name: '技术研发部', code: 'TECH' },
  { id: 'dept002', name: '市场销售部', code: 'MKT' },
  { id: 'dept003', name: '财务行政部', code: 'FIN' },
  { id: 'dept004', name: '人力资源部', code: 'HR' },
  { id: 'dept005', name: '产品运营部', code: 'PROD' },
];

export const mockProjects: Project[] = [
  { id: 'proj001', name: 'ERP系统升级', code: 'ERP-2024', departmentId: 'dept001', budget: 500000, startDate: '2024-01-01', endDate: '2024-12-31' },
  { id: 'proj002', name: '春季营销活动', code: 'MKT-SPRING', departmentId: 'dept002', budget: 200000, startDate: '2024-03-01', endDate: '2024-06-30' },
  { id: 'proj003', name: '年度团建活动', code: 'HR-TEAM', departmentId: 'dept004', budget: 80000, startDate: '2024-01-01', endDate: '2024-12-31' },
  { id: 'proj004', name: '新产品发布会', code: 'PROD-LAUNCH', departmentId: 'dept005', budget: 300000, startDate: '2024-05-01', endDate: '2024-08-31' },
  { id: 'proj005', name: '办公设备更新', code: 'ADMIN-OFFICE', departmentId: 'dept003', budget: 150000, startDate: '2024-01-01', endDate: '2024-12-31' },
];

export const mockCategories: ExpenseCategory[] = [
  { id: 'cat001', name: '差旅费', reimbursementRate: 1.0, singleLimit: 5000, monthlyLimit: 50000 },
  { id: 'cat002', name: '餐饮费', reimbursementRate: 0.8, singleLimit: 2000, monthlyLimit: 20000 },
  { id: 'cat003', name: '办公用品', reimbursementRate: 1.0, singleLimit: 3000, monthlyLimit: 10000 },
  { id: 'cat004', name: '通讯费', reimbursementRate: 1.0, singleLimit: 500, monthlyLimit: 2000 },
  { id: 'cat005', name: '会议费', reimbursementRate: 1.0, singleLimit: 20000, monthlyLimit: 100000 },
  { id: 'cat006', name: '培训费', reimbursementRate: 1.0, singleLimit: 10000, monthlyLimit: 50000 },
  { id: 'cat007', name: '业务招待费', reimbursementRate: 0.6, singleLimit: 5000, monthlyLimit: 30000 },
  { id: 'cat008', name: '交通运输费', reimbursementRate: 1.0, singleLimit: 3000, monthlyLimit: 15000 },
];

const suppliers = [
  '阿里巴巴云计算有限公司', '腾讯科技有限公司', '百度在线网络技术有限公司',
  '京东商城', '苏宁易购', '美团点评', '滴滴出行科技有限公司',
  '中国国际航空股份有限公司', '中国东方航空股份有限公司', '中国南方航空股份有限公司',
  '如家酒店集团', '汉庭酒店', '全季酒店', '希尔顿酒店',
  '顺丰速运有限公司', '圆通速递有限公司', '中通快递股份有限公司',
  '中国移动通信集团', '中国联合网络通信集团', '中国电信集团公司'
];

const invoiceNumbers = ['INV', 'FP', 'ZZS', 'PZ'];

export const mockInvoices: Invoice[] = Array.from({ length: 30 }, (_, i) => {
  const date = dayjs().subtract(Math.floor(Math.random() * 60), 'day');
  const dept = mockDepartments[Math.floor(Math.random() * mockDepartments.length)];
  const proj = mockProjects.filter(p => p.departmentId === dept.id)[0] || mockProjects[0];
  const category = mockCategories[Math.floor(Math.random() * mockCategories.length)];
  const statuses: Invoice['status'][] = ['pending', 'verified', 'classified', 'matched', 'approved', 'rejected'];
  const status = statuses[Math.floor(Math.random() * statuses.length)];
  const totalAmount = Math.floor(Math.random() * 10000) + 100;
  const reimbursableAmount = Math.floor(totalAmount * category.reimbursementRate * 100) / 100;
  const hasAttachment = Math.random() > 0.15;

  return {
    id: generateId(),
    invoiceNumber: `${invoiceNumbers[Math.floor(Math.random() * invoiceNumbers.length)]}-${date.format('YYYYMM')}-${String(i + 1).padStart(5, '0')}`,
    supplier: suppliers[Math.floor(Math.random() * suppliers.length)],
    totalAmount,
    invoiceDate: date.format('YYYY-MM-DD'),
    departmentId: dept.id,
    departmentName: dept.name,
    projectId: proj.id,
    projectName: proj.name,
    categoryId: category.id,
    categoryName: category.name,
    status,
    reimbursableAmount,
    ocrConfidence: Math.floor(Math.random() * 30 + 70) / 100,
    remarks: status === 'rejected' ? '票据信息不完整，需要补充' : '',
    processingOpinion: status === 'classified' || status === 'matched' || status === 'approved' ? '同意报销' : '',
    createdBy: 'user001',
    createdAt: date.subtract(1, 'day').toISOString(),
    updatedAt: date.toISOString(),
    attachments: hasAttachment ? [{
      id: generateId(),
      invoiceId: '',
      filePath: `/mock/invoice_${i + 1}.jpg`,
      fileType: 'image/jpeg',
      fileName: `发票_${i + 1}.jpg`,
      fileSize: Math.floor(Math.random() * 2000000) + 500000,
      createdAt: date.subtract(1, 'day').toISOString(),
    }] : [],
    hasAttachment,
  };
});

export const mockTransactions: Transaction[] = Array.from({ length: 20 }, (_, i) => {
  const date = dayjs().subtract(Math.floor(Math.random() * 60), 'day');
  const invoice = mockInvoices[i % mockInvoices.length];
  const isMatched = Math.random() > 0.4;

  return {
    id: generateId(),
    transactionNumber: `PAY-${date.format('YYYYMMDD')}-${String(i + 1).padStart(4, '0')}`,
    amount: isMatched ? invoice.totalAmount : Math.floor(Math.random() * 8000) + 500,
    transactionDate: date.format('YYYY-MM-DD'),
    payee: isMatched ? invoice.supplier : suppliers[Math.floor(Math.random() * suppliers.length)],
    purpose: isMatched ? `${invoice.categoryName}报销` : ['货款', '服务费', '采购款', '预付款'][Math.floor(Math.random() * 4)],
    status: isMatched ? 'matched' : (Math.random() > 0.5 ? 'pending' : 'unmatched'),
    bankAccount: '招商银行 6226 **** **** 8888',
    matchedInvoiceIds: isMatched ? [invoice.id] : [],
    createdAt: date.toISOString(),
  };
});

export const mockRules: ReimbursementRule[] = [
  {
    id: 'rule001',
    name: '差旅费全额报销',
    description: '员工出差期间的差旅费用按100%报销',
    ruleType: 'reimbursement_rate',
    categoryId: 'cat001',
    categoryName: '差旅费',
    value: 1.0,
    conditions: [],
    isActive: true,
    priority: 1,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'rule002',
    name: '餐饮费80%报销',
    description: '日常餐饮费用按80%报销',
    ruleType: 'reimbursement_rate',
    categoryId: 'cat002',
    categoryName: '餐饮费',
    value: 0.8,
    conditions: [],
    isActive: true,
    priority: 1,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'rule003',
    name: '业务招待费60%报销',
    description: '业务招待费用按60%报销',
    ruleType: 'reimbursement_rate',
    categoryId: 'cat007',
    categoryName: '业务招待费',
    value: 0.6,
    conditions: [],
    isActive: true,
    priority: 1,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'rule004',
    name: '差旅费单笔限额5000',
    description: '单次差旅费报销不得超过5000元',
    ruleType: 'single_limit',
    categoryId: 'cat001',
    categoryName: '差旅费',
    value: 5000,
    conditions: [],
    isActive: true,
    priority: 2,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: 'rule005',
    name: '会议费单笔限额20000',
    description: '单次会议费报销不得超过20000元',
    ruleType: 'single_limit',
    categoryId: 'cat005',
    categoryName: '会议费',
    value: 20000,
    conditions: [],
    isActive: true,
    priority: 2,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
];

export const mockExceptions: ExceptionItem[] = [
  {
    id: generateId(),
    type: 'duplicate',
    level: 'error',
    invoiceId: mockInvoices[0].id,
    invoice: mockInvoices[0],
    description: `检测到重复票据：发票号 ${mockInvoices[0].invoiceNumber} 已存在`,
    resolved: false,
    createdAt: dayjs().subtract(1, 'day').toISOString(),
  },
  {
    id: generateId(),
    type: 'missing_attachment',
    level: 'warning',
    invoiceId: mockInvoices.find(i => !i.hasAttachment)?.id || mockInvoices[1].id,
    invoice: mockInvoices.find(i => !i.hasAttachment) || mockInvoices[1],
    description: '该票据缺少电子附件，请上传原始凭证',
    resolved: false,
    createdAt: dayjs().subtract(2, 'day').toISOString(),
  },
  {
    id: generateId(),
    type: 'amount_exceed',
    level: 'warning',
    invoiceId: mockInvoices.find(i => i.totalAmount > 5000)?.id || mockInvoices[2].id,
    invoice: mockInvoices.find(i => i.totalAmount > 5000) || mockInvoices[2],
    description: `票据金额 ${mockInvoices[2].totalAmount} 元超过该类别单笔限额 5000 元`,
    resolved: false,
    createdAt: dayjs().subtract(3, 'day').toISOString(),
  },
  {
    id: generateId(),
    type: 'date_abnormal',
    level: 'info',
    invoiceId: mockInvoices[3].id,
    invoice: mockInvoices[3],
    description: `票据日期 ${mockInvoices[3].invoiceDate} 距离当前超过90天，请确认`,
    resolved: true,
    resolvedAt: dayjs().subtract(1, 'hour').toISOString(),
    resolvedBy: 'user001',
    resolution: '已确认票据有效，属于历史遗留报销',
    createdAt: dayjs().subtract(5, 'day').toISOString(),
  },
  {
    id: generateId(),
    type: 'unmatched',
    level: 'warning',
    invoiceId: mockInvoices.find(i => i.status === 'classified')?.id || mockInvoices[4].id,
    invoice: mockInvoices.find(i => i.status === 'classified') || mockInvoices[4],
    description: '该票据已完成分类但尚未匹配付款流水',
    resolved: false,
    createdAt: dayjs().subtract(1, 'day').toISOString(),
  },
];

export const mockOperationLogs: OperationLog[] = [
  { id: generateId(), userId: 'user001', userName: '张三', action: 'create_invoice', actionName: '创建票据', targetType: 'invoice', targetId: mockInvoices[0].id, targetName: mockInvoices[0].invoiceNumber, detail: `导入票据 ${mockInvoices[0].invoiceNumber}`, createdAt: dayjs().subtract(1, 'hour').toISOString() },
  { id: generateId(), userId: 'user001', userName: '张三', action: 'update_invoice', actionName: '修改票据', targetType: 'invoice', targetId: mockInvoices[1].id, targetName: mockInvoices[1].invoiceNumber, detail: `修正票据金额为 ${mockInvoices[1].totalAmount} 元`, createdAt: dayjs().subtract(2, 'hour').toISOString() },
  { id: generateId(), userId: 'user001', userName: '张三', action: 'classify_invoice', actionName: '分类票据', targetType: 'invoice', targetId: mockInvoices[2].id, targetName: mockInvoices[2].invoiceNumber, detail: `分类至 ${mockInvoices[2].departmentName} - ${mockInvoices[2].projectName}`, createdAt: dayjs().subtract(3, 'hour').toISOString() },
  { id: generateId(), userId: 'user002', userName: '李四', action: 'match_transaction', actionName: '匹配流水', targetType: 'invoice', targetId: mockInvoices[3].id, targetName: mockInvoices[3].invoiceNumber, detail: `匹配付款流水 ${mockTransactions[0].transactionNumber}`, createdAt: dayjs().subtract(4, 'hour').toISOString() },
  { id: generateId(), userId: 'user001', userName: '张三', action: 'resolve_exception', actionName: '处理异常', targetType: 'exception', targetId: mockExceptions[3].id, detail: '标记异常为已解决：历史遗留报销', createdAt: dayjs().subtract(5, 'hour').toISOString() },
  { id: generateId(), userId: 'user002', userName: '李四', action: 'export_report', actionName: '导出报表', targetType: 'report', targetId: 'report_202406', detail: '导出2024年6月报销统计报表', createdAt: dayjs().subtract(6, 'hour').toISOString() },
  { id: generateId(), userId: 'user001', userName: '张三', action: 'create_rule', actionName: '创建规则', targetType: 'rule', targetId: mockRules[0].id, targetName: mockRules[0].name, detail: `创建报销规则：${mockRules[0].name}`, createdAt: dayjs().subtract(1, 'day').toISOString() },
  { id: generateId(), userId: 'user002', userName: '李四', action: 'import_transactions', actionName: '导入流水', targetType: 'transaction', targetId: 'batch_001', detail: '批量导入20条付款流水记录', createdAt: dayjs().subtract(1, 'day').toISOString() },
  { id: generateId(), userId: 'user001', userName: '张三', action: 'approve_invoice', actionName: '审批通过', targetType: 'invoice', targetId: mockInvoices[5].id, targetName: mockInvoices[5].invoiceNumber, detail: '审批通过，同意报销', createdAt: dayjs().subtract(2, 'day').toISOString() },
  { id: generateId(), userId: 'user002', userName: '李四', action: 'reject_invoice', actionName: '审批拒绝', targetType: 'invoice', targetId: mockInvoices[6].id, targetName: mockInvoices[6].invoiceNumber, detail: '票据信息不完整，需要补充附件', createdAt: dayjs().subtract(2, 'day').toISOString() },
];

export const mockUsers: User[] = [
  { id: 'user001', username: 'admin', realName: '系统管理员', role: 'admin' },
  { id: 'user002', username: 'operator', realName: '普通操作员', role: 'operator' },
];

export const mockStatistics: StatisticsData = {
  totalInvoices: mockInvoices.length,
  totalAmount: mockInvoices.reduce((sum, inv) => sum + inv.totalAmount, 0),
  totalReimbursable: mockInvoices.reduce((sum, inv) => sum + inv.reimbursableAmount, 0),
  pendingCount: mockInvoices.filter(i => i.status === 'pending').length,
  verifiedCount: mockInvoices.filter(i => i.status === 'verified').length,
  classifiedCount: mockInvoices.filter(i => i.status === 'classified').length,
  matchedCount: mockInvoices.filter(i => i.status === 'matched').length,
  exceptionCount: mockExceptions.filter(e => !e.resolved).length,
  approvedCount: mockInvoices.filter(i => i.status === 'approved').length,
  rejectedCount: mockInvoices.filter(i => i.status === 'rejected').length,
};

export const mockMonthlySummaries: MonthlySummary[] = Array.from({ length: 6 }, (_, i) => {
  const month = dayjs().subtract(5 - i, 'month').format('YYYY-MM');
  const invoices = mockInvoices.filter(inv => inv.invoiceDate.startsWith(month));
  const totalAmount = invoices.reduce((sum, inv) => sum + inv.totalAmount, 0);
  const reimbursableAmount = invoices.reduce((sum, inv) => sum + inv.reimbursableAmount, 0);

  const deptMap = new Map<string, number>();
  const catMap = new Map<string, number>();
  invoices.forEach(inv => {
    deptMap.set(inv.departmentId, (deptMap.get(inv.departmentId) || 0) + inv.totalAmount);
    catMap.set(inv.categoryId, (catMap.get(inv.categoryId) || 0) + inv.totalAmount);
  });

  return {
    month,
    totalAmount,
    reimbursableAmount,
    invoiceCount: invoices.length,
    departmentBreakdown: Array.from(deptMap.entries()).map(([id, amount]) => ({
      departmentId: id,
      departmentName: mockDepartments.find(d => d.id === id)?.name || '',
      amount,
    })),
    categoryBreakdown: Array.from(catMap.entries()).map(([id, amount]) => ({
      categoryId: id,
      categoryName: mockCategories.find(c => c.id === id)?.name || '',
      amount,
    })),
  };
});

export const mockApprovalItems: ApprovalItem[] = mockInvoices
  .filter(i => i.status === 'approved' || i.status === 'rejected' || i.status === 'classified')
  .slice(0, 10)
  .map(inv => ({
    id: generateId(),
    invoiceId: inv.id,
    invoiceNumber: inv.invoiceNumber,
    supplier: inv.supplier,
    totalAmount: inv.totalAmount,
    reimbursableAmount: inv.reimbursableAmount,
    departmentName: inv.departmentName || '',
    projectName: inv.projectName || '',
    categoryName: inv.categoryName || '',
    invoiceDate: inv.invoiceDate,
    status: inv.status === 'approved' ? 'approved' : inv.status === 'rejected' ? 'rejected' : 'pending_approval',
    approver: inv.status === 'approved' || inv.status === 'rejected' ? '财务主管' : undefined,
    approvalDate: inv.status === 'approved' || inv.status === 'rejected' ? dayjs(inv.updatedAt).format('YYYY-MM-DD') : undefined,
    approvalComment: inv.status === 'rejected' ? inv.remarks : (inv.status === 'approved' ? '同意报销' : undefined),
    submittedAt: inv.createdAt,
  }));
