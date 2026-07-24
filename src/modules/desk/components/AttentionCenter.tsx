import React from 'react';
import { useHistory } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';
import { AttentionItem } from '../types';

export function AttentionCenter({ items }: { items: AttentionItem[] }) {
  const history = useHistory();

  if (items.length === 0) return null;

  return (
    <div className="px-4">
      <div className="flex items-center space-x-2 mb-3">
        <AlertCircle size={16} className="text-red-500" />
        <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Needs Attention</h2>
      </div>
      <div className="space-y-2">
        {items.map(item => (
          <div key={item.id} className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
            <div>
              <div className="text-sm font-semibold text-gray-900">{item.title}</div>
              <div className="text-xs text-gray-500">{item.subtitle}</div>
            </div>
            <button
              onClick={() => history.push(item.actionRoute)}
              className={`text-xs font-medium px-3 py-1.5 rounded-lg border ${
                item.urgency === 'high' ? 'border-red-200 text-red-700 bg-red-50 hover:bg-red-100' : 'border-gray-200 text-gray-700 bg-gray-50 hover:bg-gray-100'
              }`}
            >
              {item.actionLabel}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
