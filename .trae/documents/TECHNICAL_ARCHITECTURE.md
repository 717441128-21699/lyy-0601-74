## 1. 架构设计

### 1.1 系统架构图
```mermaid
graph TD
    A["Electron 主进程"] --> B["窗口管理"]
    A --> C["文件系统操作"]
    A --> D["数据库操作(SQLite)"]
    A --> E["原生API调用"]
    
    F["React 渲染进程"] --> G["UI组件层"]
    F --> H["状态管理(Zustand)"]
    F --> I["业务逻辑层"]
    F --> J["数据访问层"]
    
    J <-->|IPC通信| D
    
    K["工具库"] --> L["OCR识别(tesseract.js)"]
    K --> M["Excel解析(xlsx)"]
    K --> N["PDF解析(pdfjs)"]
    K --> O["图表(Recharts)"]
    K --> P["导出功能"]
    
    style A fill:#165DFF,stroke:#333,stroke-width:2px,color:#fff
    style F fill:#00B42A,stroke:#333,stroke-width:2px,color:#fff
    style K fill:#FF7D00,stroke:#333,stroke-width:2px,color:#fff
```

### 1.2 分层架构
- **表现层**：React组件、页面路由、UI交互
- **业务层**：报销规则引擎、匹配算法、异常检测逻辑
- **数据层**：Zustand状态管理、SQLite数据库、文件存储
- **工具层**：OCR识别、Excel/PDF解析、数据导出、图表渲染

## 2. 技术描述

### 2.1 核心技术栈
| 层级 | 技术选型 | 版本 | 用途 |
|------|----------|------|------|
| 桌面框架 | Electron | ^28.0.0 | 跨平台桌面应用容器 |
| 前端框架 | React | ^18.2.0 | UI组件化开发 |
| 开发语言 | TypeScript | ^5.3.0 | 类型安全 |
| 构建工具 | Vite | ^5.0.0 | 快速构建和热更新 |
| 样式框架 | Tailwind CSS | ^3.4.0 | 原子化CSS |
| 状态管理 | Zustand | ^4.4.0 | 轻量级状态管理 |
| 路由 | react-router-dom | ^6.20.0 | 单页应用路由 |
| 数据库 | better-sqlite3 | ^9.2.0 | 本地嵌入式数据库 |
| 图标库 | lucide-react | ^0.294.0 | 统一图标组件 |
| OCR识别 | tesseract.js | ^5.0.4 | 票据文字识别 |
| Excel处理 | xlsx | ^0.18.5 | Excel/CSV文件解析 |
| PDF处理 | pdfjs-dist | ^4.0.0 | PDF文件解析 |
| 图表库 | Recharts | ^2.10.0 | 数据可视化 |
| 日期处理 | dayjs | ^1.11.0 | 日期格式化和计算 |
| UI组件 | Headless UI | ^1.7.0 | 无样式可访问组件 |

### 2.2 项目初始化
使用Vite + React + TypeScript模板初始化，集成Electron构建桌面应用。

### 2.3 目录结构
```
src/
├── components/          # 通用组件
│   ├── layout/         # 布局组件(侧边栏、顶部栏)
│   ├── table/          # 数据表格组件
│   ├── form/           # 表单组件
│   └── common/         # 其他通用组件(按钮、模态框等)
├── pages/              # 页面组件(7个功能窗口)
│   ├── FileImport/
│   ├── InvoiceVerify/
│   ├── ExpenseClassify/
│   ├── TransactionMatch/
│   ├── ExceptionList/
│   ├── StatisticsReport/
│   └── RuleSettings/
├── store/              # Zustand状态管理
│   ├── invoiceStore.ts
│   ├── transactionStore.ts
│   ├── ruleStore.ts
│   └── uiStore.ts
├── utils/              # 工具函数
│   ├── ocr.ts          # OCR识别封装
│   ├── excel.ts        # Excel处理
│   ├── pdf.ts          # PDF处理
│   ├── export.ts       # 数据导出
│   ├── matcher.ts      # 匹配算法
│   └── validator.ts    # 数据校验
├── types/              # TypeScript类型定义
│   ├── index.ts
│   ├── invoice.ts
│   ├── transaction.ts
│   └── rule.ts
├── database/           # 数据库操作
│   ├── index.ts        # 数据库连接
│   ├── migrations/     # 数据库迁移脚本
│   └── queries/        # SQL查询封装
├── ipc/                # IPC通信封装
│   ├── main.ts         # 主进程IPC处理
│   └── renderer.ts     # 渲染进程IPC调用
├── hooks/              # 自定义Hooks
│   ├── useOCR.ts
│   ├── useImport.ts
│   └── useExport.ts
├── App.tsx             # 根组件
├── main.tsx            # 入口文件
└── index.css           # 全局样式

electron/               # Electron主进程代码
├── main.ts             # 主进程入口
├── preload.ts          # 预加载脚本
└── window.ts           # 窗口管理
```

## 3. 路由定义

| 路由路径 | 页面名称 | 说明 |
|----------|----------|------|
| / | 首页仪表盘 | 数据概览、快捷操作入口 |
| /import | 文件导入窗口 | 批量导入票据图片和流水表格 |
| /verify | 票据识别核对窗口 | OCR识别结果展示和人工修正 |
| /classify | 报销归类窗口 | 部门项目分类、可报销金额计算 |
| /match | 流水匹配窗口 | 票据与付款流水智能匹配 |
| /exception | 异常清单窗口 | 重复票据、缺少附件等异常展示 |
| /report | 统计报表窗口 | 多维度统计、图表展示、数据导出 |
| /settings | 规则设置窗口 | 报销规则配置、操作日志查看 |

## 4. 数据模型

### 4.1 ER图
```mermaid
erDiagram
    INVOICE ||--o{ INVOICE_ATTACHMENT : has
    INVOICE ||--o{ EXPENSE_ITEM : contains
    INVOICE }o--|| DEPARTMENT : belongs_to
    INVOICE }o--|| PROJECT : belongs_to
    INVOICE }o--o| TRANSACTION : matched_with
    EXPENSE_ITEM }o--|| EXPENSE_CATEGORY : belongs_to
    TRANSACTION ||--o{ TRANSACTION_DETAIL : has
    RULE ||--o{ RULE_CONDITION : has
    OPERATION_LOG }o--|| USER : operated_by
    INVOICE }o--|| USER : created_by
    
    INVOICE {
        string id PK
        string invoice_number
        string supplier
        decimal total_amount
        date invoice_date
        string department_id FK
        string project_id FK
        string status
        decimal reimbursable_amount
        string transaction_id FK
        string created_by FK
        datetime created_at
        datetime updated_at
    }
    
    INVOICE_ATTACHMENT {
        string id PK
        string invoice_id FK
        string file_path
        string file_type
        string file_name
        int file_size
        datetime created_at
    }
    
    EXPENSE_ITEM {
        string id PK
        string invoice_id FK
        string category_id FK
        decimal amount
        string description
    }
    
    EXPENSE_CATEGORY {
        string id PK
        string name
        string parent_id
        decimal reimbursement_rate
        decimal single_limit
        decimal monthly_limit
    }
    
    DEPARTMENT {
        string id PK
        string name
        string code
        string parent_id
    }
    
    PROJECT {
        string id PK
        string name
        string code
        date start_date
        date end_date
        decimal budget
    }
    
    TRANSACTION {
        string id PK
        string transaction_number
        decimal amount
        date transaction_date
        string payee
        string purpose
        string status
        string bank_account
    }
    
    TRANSACTION_DETAIL {
        string id PK
        string transaction_id FK
        string remark
        decimal amount
    }
    
    RULE {
        string id PK
        string name
        string description
        string rule_type
        boolean is_active
        int priority
    }
    
    RULE_CONDITION {
        string id PK
        string rule_id FK
        string field
        string operator
        string value
    }
    
    USER {
        string id PK
        string username
        string real_name
        string role
        string password_hash
    }
    
    OPERATION_LOG {
        string id PK
        string user_id FK
        string action
        string target_type
        string target_id
        string detail
        datetime created_at
    }
```

### 4.2 核心数据类型定义
```typescript
// 票据类型
interface Invoice {
  id: string;
  invoiceNumber: string;
  supplier: string;
  totalAmount: number;
  invoiceDate: string;
  departmentId: string;
  projectId: string;
  status: 'pending' | 'verified' | 'classified' | 'matched' | 'approved' | 'rejected';
  reimbursableAmount: number;
  transactionId?: string;
  ocrConfidence: number;
  remarks: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

// 付款流水类型
interface Transaction {
  id: string;
  transactionNumber: string;
  amount: number;
  transactionDate: string;
  payee: string;
  purpose: string;
  status: 'pending' | 'matched' | 'unmatched';
  bankAccount: string;
  matchedInvoiceIds: string[];
}

// 报销规则类型
interface ReimbursementRule {
  id: string;
  name: string;
  categoryId: string;
  reimbursementRate: number;
  singleLimit: number;
  monthlyLimit: number;
  conditions: RuleCondition[];
  isActive: boolean;
}

// 异常类型
interface ExceptionItem {
  id: string;
  type: 'duplicate' | 'missing_attachment' | 'amount_exceed' | 'date_abnormal';
  level: 'warning' | 'error' | 'info';
  invoiceId: string;
  description: string;
  resolved: boolean;
  resolvedAt?: string;
  resolvedBy?: string;
}

// 操作日志类型
interface OperationLog {
  id: string;
  userId: string;
  action: string;
  targetType: string;
  targetId: string;
  detail: string;
  createdAt: string;
}
```

### 4.3 数据库初始化SQL
```sql
-- 部门表
CREATE TABLE department (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    code TEXT UNIQUE NOT NULL,
    parent_id TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (parent_id) REFERENCES department(id)
);

-- 项目表
CREATE TABLE project (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    code TEXT UNIQUE NOT NULL,
    start_date DATE,
    end_date DATE,
    budget DECIMAL(15,2) DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 费用类别表
CREATE TABLE expense_category (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    parent_id TEXT,
    reimbursement_rate DECIMAL(5,4) DEFAULT 1.0,
    single_limit DECIMAL(15,2),
    monthly_limit DECIMAL(15,2),
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (parent_id) REFERENCES expense_category(id)
);

-- 票据表
CREATE TABLE invoice (
    id TEXT PRIMARY KEY,
    invoice_number TEXT UNIQUE NOT NULL,
    supplier TEXT NOT NULL,
    total_amount DECIMAL(15,2) NOT NULL,
    invoice_date DATE NOT NULL,
    department_id TEXT,
    project_id TEXT,
    status TEXT NOT NULL DEFAULT 'pending',
    reimbursable_amount DECIMAL(15,2) DEFAULT 0,
    transaction_id TEXT,
    ocr_confidence DECIMAL(5,4) DEFAULT 0,
    remarks TEXT,
    created_by TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (department_id) REFERENCES department(id),
    FOREIGN KEY (project_id) REFERENCES project(id),
    FOREIGN KEY (transaction_id) REFERENCES transaction(id)
);

-- 票据附件表
CREATE TABLE invoice_attachment (
    id TEXT PRIMARY KEY,
    invoice_id TEXT NOT NULL,
    file_path TEXT NOT NULL,
    file_type TEXT NOT NULL,
    file_name TEXT NOT NULL,
    file_size INTEGER NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (invoice_id) REFERENCES invoice(id) ON DELETE CASCADE
);

-- 付款流水表
CREATE TABLE transaction (
    id TEXT PRIMARY KEY,
    transaction_number TEXT UNIQUE NOT NULL,
    amount DECIMAL(15,2) NOT NULL,
    transaction_date DATE NOT NULL,
    payee TEXT NOT NULL,
    purpose TEXT,
    status TEXT NOT NULL DEFAULT 'pending',
    bank_account TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 规则表
CREATE TABLE rule (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    rule_type TEXT NOT NULL,
    is_active INTEGER DEFAULT 1,
    priority INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 规则条件表
CREATE TABLE rule_condition (
    id TEXT PRIMARY KEY,
    rule_id TEXT NOT NULL,
    field TEXT NOT NULL,
    operator TEXT NOT NULL,
    value TEXT NOT NULL,
    FOREIGN KEY (rule_id) REFERENCES rule(id) ON DELETE CASCADE
);

-- 用户表
CREATE TABLE user (
    id TEXT PRIMARY KEY,
    username TEXT UNIQUE NOT NULL,
    real_name TEXT NOT NULL,
    role TEXT NOT NULL DEFAULT 'operator',
    password_hash TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 操作日志表
CREATE TABLE operation_log (
    id TEXT PRIMARY KEY,
    user_id TEXT NOT NULL,
    action TEXT NOT NULL,
    target_type TEXT NOT NULL,
    target_id TEXT NOT NULL,
    detail TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES user(id)
);

-- 索引
CREATE INDEX idx_invoice_status ON invoice(status);
CREATE INDEX idx_invoice_date ON invoice(invoice_date);
CREATE INDEX idx_invoice_department ON invoice(department_id);
CREATE INDEX idx_invoice_project ON invoice(project_id);
CREATE INDEX idx_transaction_date ON transaction(transaction_date);
CREATE INDEX idx_transaction_status ON transaction(status);
CREATE INDEX idx_operation_log_date ON operation_log(created_at);
```

## 5. 核心业务逻辑

### 5.1 OCR识别流程
1. 用户导入票据图片
2. 调用tesseract.js进行文字识别
3. 解析识别结果，提取关键字段(发票号、金额、日期、供应商)
4. 计算识别置信度
5. 保存识别结果到数据库，状态设为pending

### 5.2 智能匹配算法
1. 基于金额精确匹配(±0.01)
2. 基于日期范围匹配(前后7天)
3. 基于供应商名称模糊匹配(字符串相似度)
4. 综合计算匹配度得分
5. 按匹配度排序推荐最优匹配

### 5.3 异常检测规则
1. **重复票据检测**：票据号码相同 + 金额相同 + 日期相差≤30天
2. **缺少附件检测**：票据记录存在但无对应附件记录
3. **金额超限检测**：单张金额 > 类别单笔限额 OR 月度累计 > 类别月度限额
4. **日期异常检测**：票据日期 > 当前日期 OR 票据日期 < 365天前

### 5.4 可报销金额计算
1. 匹配费用类别
2. 应用报销比例
3. 检查单笔限额
4. 检查月度累计限额
5. 计算最终可报销金额 = min(实际金额 × 比例, 单笔限额, 月度限额 - 已报销)

## 6. IPC通信设计

### 6.1 主进程提供的API
```typescript
// 文件操作
api.file.selectFiles(): Promise<FileInfo[]>
api.file.readFile(path: string): Promise<Buffer>
api.file.saveFile(data: Buffer, filename: string): Promise<string>

// 数据库操作
api.db.query(sql: string, params: any[]): Promise<any[]>
api.db.run(sql: string, params: any[]): Promise<{ changes: number }>
api.db.transaction(operations: DBOperation[]): Promise<boolean>

// OCR识别
api.ocr.recognize(imagePath: string): Promise<OCRResult>

// Excel/PDF解析
api.excel.parse(filePath: string): Promise<any[][]>
api.pdf.parse(filePath: string): Promise<string>

// 数据导出
api.export.toExcel(data: any[], filename: string): Promise<string>
api.export.toPDF(data: any[], filename: string): Promise<string>
```

## 7. 性能优化策略

1. **虚拟滚动**：处理大量数据表格时使用虚拟滚动，仅渲染可见区域
2. **惰性加载**：图片预览使用懒加载，避免一次性加载大量图片
3. **Web Worker**：OCR识别、匹配算法等耗时操作在Web Worker中执行
4. **数据分页**：数据库查询使用LIMIT/OFFSET，前端分页展示
5. **缓存策略**：常用数据(部门、项目、类别)缓存到内存
6. **防抖节流**：搜索、筛选等高频操作使用防抖节流优化
