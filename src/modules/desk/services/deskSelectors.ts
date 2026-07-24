import { repo } from '../../../db/repository';
import { db } from '../../../db/db';
import { AttentionItem, ActivityItem, DeskSummary } from '../types';

export const deskSelectors = {
  async getSummary(): Promise<DeskSummary> {
    const sum = await repo.getDashboardSummary();
    return {
      ...sum,
      pendingFollowUpsCount: 0, // stub for future leads module
      pendingOrdersCount: 0 // stub for future orders module
    };
  },

  async getAttentionItems(): Promise<AttentionItem[]> {
    const items: AttentionItem[] = [];
    const parties = await db.parties.toArray();
    parties.filter(p => p.balance > 0).forEach(p => {
      items.push({
        id: `due-${p.id}`,
        type: 'due',
        title: p.name,
        subtitle: 'Payment Pending',
        amount: p.balance,
        urgency: 'high',
        actionLabel: 'Collect',
        actionRoute: `/transactions/new?tab=collection&partyId=${p.id}`
      });
    });

    const catalog = await db.catalogItems.toArray();
    catalog.filter(c => c.kind === 'product' && c.stockQty !== null && c.lowStockThreshold !== null && c.stockQty !== undefined && c.lowStockThreshold !== undefined && c.stockQty <= c.lowStockThreshold).forEach(c => {
      items.push({
        id: `stock-${c.id}`,
        type: 'stock',
        title: c.name,
        subtitle: `Only ${c.stockQty} left`,
        urgency: 'high',
        actionLabel: 'Restock',
        actionRoute: `/catalog`
      });
    });

    const bindings = await db.planBindings.where('status').equals('active').toArray();
    const now = new Date();
    const sevenDaysFromNow = new Date();
    sevenDaysFromNow.setDate(now.getDate() + 7);
    for (const b of bindings) {
      const end = new Date(b.endDate);
      if (end >= now && end <= sevenDaysFromNow) {
        const party = await db.parties.get(b.partyId);
        const plan = await db.catalogItems.get(b.catalogItemId);
        items.push({
          id: `renewal-${b.id}`,
          type: 'renewal',
          title: party?.name || 'Unknown',
          subtitle: `${plan?.name} expires soon`,
          dueDate: b.endDate,
          urgency: 'medium',
          actionLabel: 'Renew',
          actionRoute: `/parties/${b.partyId}`
        });
      }
    }

    // Sort: high urgency first
    items.sort((a, b) => {
      if (a.urgency === 'high' && b.urgency !== 'high') return -1;
      if (a.urgency !== 'high' && b.urgency === 'high') return 1;
      return 0;
    });

    return items;
  },

  async getRecentActivity(limit = 10): Promise<ActivityItem[]> {
    const txs = await repo.listTransactions();
    const recent = txs.slice(0, limit);
    const activities: ActivityItem[] = [];

    for (const tx of recent) {
      let title = 'Expense';
      if (tx.partyId) {
        const party = await repo.getParty(tx.partyId);
        if (party) title = party.name;
        else title = 'Walk-in';
      }

      activities.push({
        id: tx.id,
        type: tx.type === 'adjustment' ? 'expense' : tx.type, // map adjustment to expense visually or skip
        title,
        subtitle: tx.paymentMode,
        amount: tx.amount,
        timestamp: tx.createdAt,
        route: `/transactions`
      });
    }

    return activities;
  },

  async getBusinessName(): Promise<string> {
    const p = await repo.getBusinessProfile();
    return p?.name || 'My Business';
  }
};

// Optional mock seed logic
export const mockSeedDesk = async () => {
  const p1 = await repo.createParty({ name: 'Ravi Traders', type: 'customer', balance: 2300 });
  const c1 = await repo.createCatalogItem({ name: 'Rice 5kg', price: 450, kind: 'product', unit: 'bag', stockQty: 2, lowStockThreshold: 5, isActive: true });
  const c2 = await repo.createCatalogItem({ name: 'Gold Plan', price: 999, kind: 'plan', durationDays: 30, isActive: true });

  await repo.createTransaction({
    type: 'sale',
    amount: 900,
    paymentMode: 'credit',
    partyId: p1,
    lineItems: [{ catalogItemId: c1, name: 'Rice 5kg', qty: 2, rate: 450, amount: 900 }]
  });

  const now = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(now.getDate() + 1);

  await repo.createPlanBinding({
    partyId: p1,
    catalogItemId: c2,
    startDate: now.toISOString(),
    endDate: tomorrow.toISOString(),
    status: 'active'
  });
};
