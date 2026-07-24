import React from 'react';
import { useHistory } from 'react-router-dom';
import { Rocket, PlusCircle } from 'lucide-react';

export function EmptyDeskState() {
  const history = useHistory();

  return (
    <div className="px-4 py-8 flex flex-col items-center justify-center text-center">
      <div className="bg-indigo-50 p-4 rounded-full mb-4">
        <Rocket size={48} className="text-indigo-600" />
      </div>
      <h2 className="text-lg font-bold text-gray-900 mb-2">Welcome to your Desk</h2>
      <p className="text-sm text-gray-500 mb-6 max-w-xs">
        Your workspace is ready. Record your first sale, add a customer, or log an expense to get started.
      </p>
      <div className="space-y-3 w-full max-w-xs">
        <button onClick={() => history.push('/transactions/new?tab=sale')} className="w-full flex items-center justify-center space-x-2 bg-indigo-600 text-white py-2.5 rounded-xl font-medium shadow-sm">
          <PlusCircle size={18} />
          <span>Record First Sale</span>
        </button>
        <button onClick={() => history.push('/parties?new=true')} className="w-full flex items-center justify-center space-x-2 bg-white border border-gray-200 text-gray-700 py-2.5 rounded-xl font-medium shadow-sm">
          <PlusCircle size={18} />
          <span>Add a Customer</span>
        </button>
      </div>
    </div>
  );
}
