import React, { useEffect, useState } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import { ArrowLeft, Edit2, Trash2, IndianRupee, ShoppingCart } from 'lucide-react';
import { repo } from '../db/repository';
import { Party, Transaction } from '../types';

export default function PartyDetail() {
  const { id } = useParams<{ id: string }>();
  const history = useHistory();
  const [party, setParty] = useState<Party | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    const p = await repo.getParty(id);
    if (!p) {
      history.replace('/parties');
      return;
    }
    setParty(p);
    const txs = await repo.listTransactionsByParty(id);
    setTransactions(txs);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);



  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this party? This will not delete their transactions, but they will become orphaned.')) {
      await repo.deleteParty(id);
      history.replace('/parties');
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Math.abs(amount));
  };

  if (loading || !party) return <div className="p-4">Loading...</div>;

  return (
    <div className="flex flex-col h-full bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white p-4 shadow-sm sticky top-0 z-10 flex items-center justify-between">
        <div className="flex items-center">
          <button onClick={() => history.push('/parties')} className="mr-3 text-gray-600"><ArrowLeft size={24} /></button>
          <div>
            <h1 className="text-lg font-bold text-gray-900">{party.name}</h1>
            <div className="text-xs text-gray-500">{party.phone || 'No phone'}</div>
          </div>
        </div>
        <div className="flex space-x-2">
          <button onClick={handleDelete} className="p-2 text-red-500 hover:bg-red-50 rounded-full"><Trash2 size={18} /></button>
        </div>
      </div>

      {/* Balance Card */}
      <div className="p-4">
        <div className={`p-6 rounded-xl text-center text-white shadow-md ${
          party.balance > 0 ? 'bg-red-500' : party.balance < 0 ? 'bg-emerald-500' : 'bg-gray-400'
        }`}>
          <div className="text-sm opacity-90 mb-1 uppercase tracking-wide font-medium">
            {party.balance > 0 ? 'They Owe You' : party.balance < 0 ? 'You Owe Them' : 'Settled Balance'}
          </div>
          <div className="text-4xl font-bold">{formatCurrency(party.balance)}</div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="px-4 grid grid-cols-2 gap-3 mb-6">
        <button
          onClick={() => history.push(`/transactions/new?tab=collection&partyId=${party.id}`)}
          className="flex items-center justify-center py-3 bg-white border border-emerald-200 text-emerald-700 rounded-lg shadow-sm font-medium"
        >
          <IndianRupee size={18} className="mr-2" /> Collect
        </button>
        <button
          onClick={() => history.push(`/transactions/new?tab=sale&partyId=${party.id}`)}
          className="flex items-center justify-center py-3 bg-white border border-indigo-200 text-indigo-700 rounded-lg shadow-sm font-medium"
        >
          <ShoppingCart size={18} className="mr-2" /> New Sale
        </button>
      </div>

      {/* Transaction History */}
      <div className="flex-1 px-4">
        <h2 className="text-sm font-semibold text-gray-800 mb-3">Transaction History</h2>
        <div className="space-y-2">
          {transactions.length === 0 ? (
            <div className="text-center text-gray-500 py-8 text-sm">No transactions yet.</div>
          ) : (
            transactions.map(tx => (
              <div key={tx.id} className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 flex justify-between items-center">
                <div>
                  <div className="text-sm font-medium text-gray-900 capitalize">{tx.type}</div>
                  <div className="text-xs text-gray-500">{new Date(tx.createdAt).toLocaleDateString()} • {tx.paymentMode}</div>
                </div>
                <div className={`font-bold ${
                  tx.type === 'collection' ? 'text-emerald-600' :
                  (tx.type === 'sale' && tx.paymentMode === 'credit') ? 'text-red-600' : 'text-gray-900'
                }`}>
                  {tx.type === 'collection' ? '-' : (tx.type === 'sale' && tx.paymentMode === 'credit') ? '+' : ''}
                  {formatCurrency(tx.amount)}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
