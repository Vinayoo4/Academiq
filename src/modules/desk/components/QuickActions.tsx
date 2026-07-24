import React from 'react';
import { useHistory } from 'react-router-dom';
import { ShoppingCart, IndianRupee, FileMinus, Users, QrCode } from 'lucide-react';

export function QuickActions() {
  const history = useHistory();

  const actions = [
    { icon: ShoppingCart, label: 'New Sale', path: '/transactions/new?tab=sale', color: 'text-indigo-700', bg: 'bg-indigo-50 hover:bg-indigo-100' },
    { icon: IndianRupee, label: 'Collect', path: '/transactions/new?tab=collection', color: 'text-emerald-700', bg: 'bg-emerald-50 hover:bg-emerald-100' },
    { icon: FileMinus, label: 'Expense', path: '/transactions/new?tab=expense', color: 'text-orange-700', bg: 'bg-orange-50 hover:bg-orange-100' },
    { icon: Users, label: 'Add Party', path: '/parties?new=true', color: 'text-blue-700', bg: 'bg-blue-50 hover:bg-blue-100' },
    { icon: QrCode, label: 'Share QR', path: '/qr', color: 'text-purple-700', bg: 'bg-purple-50 hover:bg-purple-100' },
  ];

  return (
    <div className="px-4">
      <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">Quick Actions</h2>
      <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-hide">
        {actions.map(action => (
          <button
            key={action.label}
            onClick={() => history.push(action.path)}
            className={`flex flex-col items-center justify-center p-3 rounded-xl min-w-[72px] ${action.bg} ${action.color} transition-colors`}
          >
            <action.icon size={22} className="mb-2" />
            <span className="text-[10px] font-medium leading-tight">{action.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
