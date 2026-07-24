import React from 'react';
import { useHistory } from 'react-router-dom';
import { ShoppingCart, TrendingUp, TrendingDown, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { ActivityItem } from '../types';

const formatCurrency = (amount: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

export function RecentActivity({ activities }: { activities: ActivityItem[] }) {
  const history = useHistory();

  if (activities.length === 0) return null;

  return (
    <div className="px-4">
      <div className="flex items-center space-x-2 mb-3">
        <Clock size={16} className="text-gray-400" />
        <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Recent Activity</h2>
      </div>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 divide-y divide-gray-50">
        {activities.map(act => (
          <div key={act.id} onClick={() => history.push(act.route)} className="p-3 flex justify-between items-center cursor-pointer hover:bg-gray-50">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-full ${
                act.type === 'sale' ? 'bg-indigo-50 text-indigo-600' :
                act.type === 'collection' ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600'
              }`}>
                {act.type === 'sale' ? <ShoppingCart size={14} /> : act.type === 'collection' ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
              </div>
              <div>
                <div className="text-sm font-medium text-gray-900">{act.title}</div>
                <div className="text-[10px] text-gray-500 flex space-x-1">
                  <span className="capitalize">{act.type}</span>
                  <span>•</span>
                  <span>{formatDistanceToNow(new Date(act.timestamp), { addSuffix: true })}</span>
                </div>
              </div>
            </div>
            {act.amount !== undefined && (
              <div className={`text-sm font-bold ${act.type === 'collection' ? 'text-emerald-600' : 'text-gray-900'}`}>
                {act.type === 'collection' ? '+' : ''}{formatCurrency(act.amount)}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
