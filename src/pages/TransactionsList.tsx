import React, { useEffect, useState } from 'react';
import { Search, ShoppingCart, TrendingUp, TrendingDown, Trash2 } from 'lucide-react';
import { repo } from '../db/repository';
import { Transaction } from '../types';

export default function TransactionsList() {
  const [transactions, setTransactions] = useState<(Transaction & { partyName?: string })[]>([]);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<'all'|'sale'|'collection'|'expense'>('all');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    const txs = await repo.listTransactions();

    // Enrich with party names
    const enriched = await Promise.all(txs.map(async (tx) => {
      let partyName = 'Walk-in';
      if (tx.partyId) {
        const party = await repo.getParty(tx.partyId);
        if (party) partyName = party.name;
      }
      return { ...tx, partyName };
    }));

    setTransactions(enriched);
    setLoading(false);
  };

  useEffect(() => {
    load();

  }, []);



  const handleDelete = async (id: string) => {
    if (window.confirm('Delete this transaction? This action cannot be undone.')) {
      await repo.deleteTransaction(id);
      load();
    }
  };

  const filtered = transactions.filter(tx => {
    if (typeFilter !== 'all' && tx.type !== typeFilter) return false;
    const term = search.toLowerCase();
    if (term) {
      return tx.partyName?.toLowerCase().includes(term) || tx.note?.toLowerCase().includes(term);
    }
    return true;
  });

  const formatCurrency = (amount: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);

  if (loading) return <div className="p-4">Loading...</div>;

  return (
    <div className="flex flex-col h-full bg-gray-50 pb-20">
      <div className="bg-white p-4 shadow-sm z-10 sticky top-0">
        <h1 className="text-lg font-bold text-gray-900 mb-3">All Transactions</h1>

        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search party or note..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div className="flex space-x-2 overflow-x-auto pb-1 scrollbar-hide">
          {(['all', 'sale', 'collection', 'expense'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`px-4 py-1.5 rounded-full text-xs font-medium capitalize whitespace-nowrap ${
                typeFilter === t ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-600 border border-gray-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 p-2 space-y-2">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center mt-20 text-gray-500 text-sm">
            No transactions found.
          </div>
        ) : (
          filtered.map(tx => (
            <div key={tx.id} className="bg-white p-3 rounded-lg shadow-sm border border-gray-100 flex flex-col">
              <div className="flex justify-between items-start mb-2">
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-full ${
                    tx.type === 'sale' ? 'bg-indigo-100 text-indigo-600' :
                    tx.type === 'collection' ? 'bg-emerald-100 text-emerald-600' : 'bg-orange-100 text-orange-600'
                  }`}>
                    {tx.type === 'sale' ? <ShoppingCart size={16} /> :
                     tx.type === 'collection' ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900">
                      {tx.type === 'expense' ? (tx.note || 'Expense') : tx.partyName}
                    </div>
                    <div className="text-xs text-gray-500 flex space-x-1">
                      <span className="capitalize">{tx.type}</span>
                      <span>•</span>
                      <span>{new Date(tx.createdAt).toLocaleDateString()} {new Date(tx.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-sm font-bold ${
                    tx.type === 'collection' ? 'text-emerald-600' : 'text-gray-900'
                  }`}>
                    {tx.type === 'collection' ? '+' : ''}{formatCurrency(tx.amount)}
                  </div>
                  <div className="text-[10px] text-gray-500 uppercase font-medium">{tx.paymentMode}</div>
                </div>
              </div>

              {tx.lineItems && tx.lineItems.length > 0 && (
                <div className="mt-2 bg-gray-50 p-2 rounded text-xs text-gray-600 border border-gray-100">
                  {tx.lineItems.map((li, i) => (
                    <div key={i} className="flex justify-between">
                      <span>{li.qty} x {li.name}</span>
                      <span>₹{li.amount}</span>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex justify-end mt-2 pt-2 border-t border-gray-50">
                <button onClick={() => handleDelete(tx.id)} className="text-gray-400 hover:text-red-500 p-1 rounded transition-colors">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
