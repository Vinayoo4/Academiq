import React from 'react';
import { useHistory } from 'react-router-dom';
import { DeskSummary } from '../types';

const formatCurrency = (amount: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

export function DeskStats({ summary }: { summary: DeskSummary }) {
  const history = useHistory();

  return (
    <div className="grid grid-cols-2 gap-3 px-4">
      <div onClick={() => history.push('/transactions')} className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 active:bg-gray-50 cursor-pointer">
        <div className="text-gray-500 text-[10px] font-semibold uppercase tracking-wider mb-1">Today Sales</div>
        <div className="text-xl font-bold text-gray-900">{formatCurrency(summary.todaySales)}</div>
      </div>
      <div onClick={() => history.push('/transactions')} className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 active:bg-gray-50 cursor-pointer">
        <div className="text-gray-500 text-[10px] font-semibold uppercase tracking-wider mb-1">Collections</div>
        <div className="text-xl font-bold text-emerald-600">{formatCurrency(summary.todayCollections)}</div>
      </div>
      <div onClick={() => history.push('/transactions/new?tab=expense')} className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 active:bg-gray-50 cursor-pointer">
        <div className="text-gray-500 text-[10px] font-semibold uppercase tracking-wider mb-1">Expenses</div>
        <div className="text-xl font-bold text-gray-900">{formatCurrency(summary.todayExpenses)}</div>
      </div>
      <div onClick={() => history.push('/parties')} className="bg-red-50 p-3 rounded-xl shadow-sm border border-red-100 active:bg-red-100 cursor-pointer">
        <div className="text-red-600 text-[10px] font-semibold uppercase tracking-wider mb-1">Pending Dues</div>
        <div className="text-xl font-bold text-red-700">{formatCurrency(summary.pendingDues)}</div>
      </div>
    </div>
  );
}
