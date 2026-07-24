export interface AttentionItem {
  id: string;
  type: 'due' | 'renewal' | 'stock' | 'lead' | 'order';
  title: string;
  subtitle?: string;
  amount?: number;
  dueDate?: string;
  urgency: 'high' | 'medium' | 'low';
  actionLabel: string;
  actionRoute: string;
}

export interface ActivityItem {
  id: string;
  type: 'sale' | 'collection' | 'expense' | 'lead' | 'renewal' | 'order' | 'stock';
  title: string;
  subtitle?: string;
  amount?: number;
  timestamp: string;
  route: string;
}

export interface DeskSummary {
  todaySales: number;
  todayCollections: number;
  todayExpenses: number;
  pendingDues: number;
  lowStockCount: number;
  expiringRenewalsCount: number;
  pendingFollowUpsCount: number;
  pendingOrdersCount: number;
}
