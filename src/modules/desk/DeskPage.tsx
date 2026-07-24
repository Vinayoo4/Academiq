import React from 'react';
import { useDeskData } from './hooks/useDeskData';
import { DeskHeader } from './components/DeskHeader';
import { DeskStats } from './components/DeskStats';
import { QuickActions } from './components/QuickActions';
import { AttentionCenter } from './components/AttentionCenter';
import { RecentActivity } from './components/RecentActivity';
import { EmptyDeskState } from './components/EmptyDeskState';

export default function DeskPage() {
  const { loading, businessName, summary, attentionItems, recentActivity, isEmpty } = useDeskData();

  if (loading) {
    return (
      <div className="p-4 space-y-4">
        <div className="h-12 bg-gray-200 animate-pulse rounded-lg"></div>
        <div className="h-24 bg-gray-200 animate-pulse rounded-lg"></div>
        <div className="h-24 bg-gray-200 animate-pulse rounded-lg"></div>
      </div>
    );
  }

  const urgentCount = attentionItems.length;
  const summaryText = urgentCount > 0 ? `${urgentCount} item${urgentCount > 1 ? 's' : ''} need${urgentCount === 1 ? 's' : ''} attention` : '';

  return (
    <div className="flex flex-col h-full bg-gray-50 pb-20">
      <DeskHeader businessName={businessName} summaryText={summaryText} />

      {isEmpty ? (
        <EmptyDeskState />
      ) : (
        <div className="space-y-6 pt-4">
          <QuickActions />
          <DeskStats summary={summary} />
          <AttentionCenter items={attentionItems} />
          <RecentActivity activities={recentActivity} />
        </div>
      )}
    </div>
  );
}
