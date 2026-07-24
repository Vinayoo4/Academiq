import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { repo } from '../db/repository';
import { db } from '../db/db';
import { deskSelectors } from '../modules/desk/services/deskSelectors';

describe('Critical Business Logic', () => {
  beforeEach(async () => {
    // Clear all DB state before each test
    await repo.clearAllData();
  });

  afterEach(async () => {
    await repo.clearAllData();
  });

  it('calculates balance correctly on credit sales and collections', async () => {
    const partyId = await repo.createParty({ name: 'Test Party', type: 'customer', balance: 0 });

    // Credit sale
    await repo.createTransaction({
      type: 'sale',
      amount: 1000,
      paymentMode: 'credit',
      partyId,
    });

    let party = await repo.getParty(partyId);
    expect(party?.balance).toBe(1000);

    // Collection
    await repo.createTransaction({
      type: 'collection',
      amount: 400,
      paymentMode: 'cash',
      partyId,
    });

    party = await repo.getParty(partyId);
    expect(party?.balance).toBe(600);
  });

  it('decrements stock on sale', async () => {
    const catalogId = await repo.createCatalogItem({
      name: 'Test Item',
      price: 100,
      kind: 'product',
      stockQty: 10,
      isActive: true
    });

    await repo.createTransaction({
      type: 'sale',
      amount: 200,
      paymentMode: 'cash',
      partyId: null,
      lineItems: [
        { catalogItemId: catalogId, name: 'Test Item', qty: 2, rate: 100, amount: 200 }
      ]
    });

    const item = await repo.getCatalogItem(catalogId);
    expect(item?.stockQty).toBe(8);
  });

  it('computes desk summary totals correctly', async () => {
    await repo.createTransaction({ type: 'sale', amount: 500, paymentMode: 'cash', partyId: null });
    await repo.createTransaction({ type: 'collection', amount: 200, paymentMode: 'upi', partyId: null });
    await repo.createTransaction({ type: 'expense', amount: 150, paymentMode: 'cash', partyId: null });

    const summary = await deskSelectors.getSummary();
    expect(summary.todaySales).toBe(500);
    expect(summary.todayCollections).toBe(200);
    expect(summary.todayExpenses).toBe(150);
  });

  it('identifies alerts correctly (low stock, dues, renewals)', async () => {
    // Low stock
    await repo.createCatalogItem({
      name: 'Low Stock Item',
      price: 100,
      kind: 'product',
      stockQty: 2,
      lowStockThreshold: 5,
      isActive: true
    });

    // Pending Due
    await repo.createParty({
      name: 'Debtor',
      type: 'customer',
      balance: 500
    });

    const items = await deskSelectors.getAttentionItems();

    // We expect 1 due and 1 stock
    expect(items.length).toBe(2);
    expect(items.some(i => i.type === 'stock')).toBe(true);
    expect(items.some(i => i.type === 'due')).toBe(true);
  });
});
