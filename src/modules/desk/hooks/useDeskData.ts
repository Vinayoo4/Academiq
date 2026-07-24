import { useState, useEffect, useCallback } from 'react';
import { deskSelectors } from '../services/deskSelectors';
import { DeskSummary, AttentionItem, ActivityItem } from '../types';

export function useDeskData() {
  const [loading, setLoading] = useState(true);
  const [businessName, setBusinessName] = useState('');
  const [summary, setSummary] = useState<DeskSummary>({
    todaySales: 0, todayCollections: 0, todayExpenses: 0, pendingDues: 0,
    lowStockCount: 0, expiringRenewalsCount: 0, pendingFollowUpsCount: 0, pendingOrdersCount: 0
  });
  const [attentionItems, setAttentionItems] = useState<AttentionItem[]>([]);
  const [recentActivity, setRecentActivity] = useState<ActivityItem[]>([]);

  const load = useCallback(async () => {
    try {
      const [name, sum, items, activities] = await Promise.all([
        deskSelectors.getBusinessName(),
        deskSelectors.getSummary(),
        deskSelectors.getAttentionItems(),
        deskSelectors.getRecentActivity()
      ]);
      setBusinessName(name);
      setSummary(sum);
      setAttentionItems(items);
      setRecentActivity(activities);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    const interval = setInterval(load, 5000);
    return () => clearInterval(interval);
  }, [load]);

  const isEmpty = summary.todaySales === 0 && summary.todayCollections === 0 && summary.todayExpenses === 0 && attentionItems.length === 0 && recentActivity.length === 0;

  return { loading, businessName, summary, attentionItems, recentActivity, isEmpty, refresh: load };
}
