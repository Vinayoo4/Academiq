import React, { useState, useEffect } from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import { repo } from '../db/repository';
import { Party, CatalogItem, LineItem } from '../types';

export default function NewTransaction() {
  const history = useHistory();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const initialTab = (params.get('tab') as 'sale'|'collection'|'expense') || 'sale';
  const initialPartyId = params.get('partyId') || '';

  const [tab, setTab] = useState<'sale'|'collection'|'expense'>(initialTab);
  const [parties, setParties] = useState<Party[]>([]);
  const [catalog, setCatalog] = useState<CatalogItem[]>([]);
  const [partyId, setPartyId] = useState(initialPartyId);
  const [amount, setAmount] = useState('');
  const [paymentMode, setPaymentMode] = useState<'cash'|'upi'|'credit'>('cash');
  const [note, setNote] = useState('');
  const [lineItems, setLineItems] = useState<LineItem[]>([]);

  useEffect(() => {
    repo.listParties().then(setParties);
    repo.listCatalogItems().then(items => setCatalog(items.filter(i => i.isActive)));
  }, []);

  useEffect(() => {
    if (tab === 'collection' && partyId) {
      const p = parties.find(x => x.id === partyId);
      if (p && p.balance > 0) setAmount(p.balance.toString());
    }
  }, [partyId, tab, parties]);

  const addLineItem = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const id = e.target.value;
    if (!id) return;
    const item = catalog.find(i => i.id === id);
    if (item) {
      setLineItems([...lineItems, { catalogItemId: item.id, name: item.name, qty: 1, rate: item.price, amount: item.price }]);
    }
    e.target.value = '';
  };

  const updateLineQty = (index: number, qty: number) => {
    const newItems = [...lineItems];
    newItems[index].qty = qty;
    newItems[index].amount = qty * newItems[index].rate;
    setLineItems(newItems);
  };

  const removeLineItem = (index: number) => {
    setLineItems(lineItems.filter((_, i) => i !== index));
  };

  const totalSaleAmount = lineItems.reduce((sum, item) => sum + item.amount, 0);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (tab === 'sale') {
      if (lineItems.length === 0) return alert('Add items to sale');
      if (paymentMode === 'credit' && !partyId) return alert('Select a party for credit sales');
      await repo.createTransaction({
        type: 'sale',
        partyId: partyId || null,
        amount: totalSaleAmount,
        paymentMode,
        lineItems
      });
    } else if (tab === 'collection') {
      if (!partyId) return alert('Select a party');
      if (!amount || Number(amount) <= 0) return alert('Enter valid amount');
      await repo.createTransaction({
        type: 'collection',
        partyId,
        amount: Number(amount),
        paymentMode: paymentMode === 'credit' ? 'cash' : paymentMode, // collections can't be credit
      });
    } else if (tab === 'expense') {
      if (!amount || Number(amount) <= 0) return alert('Enter valid amount');
      await repo.createTransaction({
        type: 'expense',
        partyId: null,
        amount: Number(amount),
        paymentMode: paymentMode === 'credit' ? 'cash' : paymentMode,
        note
      });
    }

    history.push('/');
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 pb-20">
      <div className="bg-white p-4 shadow-sm z-10 sticky top-0">
        <h1 className="text-lg font-bold text-gray-900 mb-3">New Transaction</h1>
        <div className="flex border-b border-gray-200">
          {(['sale', 'collection', 'expense'] as const).map(t => (
            <button key={t} onClick={() => setTab(t)} className={`flex-1 py-2 text-sm font-medium text-center capitalize ${tab === t ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500'}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSave} className="p-4 space-y-4">
        {tab !== 'expense' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Party</label>
            <select value={partyId} onChange={e => setPartyId(e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm bg-white" required={tab === 'collection'}>
              <option value="">{tab === 'sale' ? 'Walk-in / Cash Customer' : 'Select Party'}</option>
              {parties.map(p => <option key={p.id} value={p.id}>{p.name} {p.balance > 0 ? `(₹${p.balance} due)` : ''}</option>)}
            </select>
          </div>
        )}

        {tab === 'sale' && (
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">Items</label>
            <select onChange={addLineItem} value="" className="w-full px-3 py-2 border border-indigo-300 bg-indigo-50 text-indigo-800 rounded-lg text-sm font-medium">
              <option value="">+ Add Item to Sale</option>
              {catalog.map(c => <option key={c.id} value={c.id}>{c.name} - ₹{c.price}</option>)}
            </select>

            {lineItems.length > 0 && (
              <div className="bg-white rounded-lg border border-gray-200 divide-y">
                {lineItems.map((li, idx) => (
                  <div key={idx} className="p-3 flex items-center justify-between">
                    <div>
                      <div className="font-medium text-sm text-gray-900">{li.name}</div>
                      <div className="text-xs text-gray-500">₹{li.rate} x <input type="number" min="1" value={li.qty} onChange={e => updateLineQty(idx, Number(e.target.value))} className="w-12 border rounded px-1 text-center" /></div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="font-bold text-gray-900">₹{li.amount}</div>
                      <button type="button" onClick={() => removeLineItem(idx)} className="text-red-500 text-xs font-medium">X</button>
                    </div>
                  </div>
                ))}
                <div className="p-3 bg-gray-50 flex justify-between font-bold">
                  <span>Total</span>
                  <span>₹{totalSaleAmount}</span>
                </div>
              </div>
            )}
          </div>
        )}

        {tab !== 'sale' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Amount (₹)</label>
            <input type="number" required min="1" value={amount} onChange={e => setAmount(e.target.value)} className="w-full px-3 py-2 border rounded-lg text-lg font-bold" />
          </div>
        )}

        {tab === 'expense' && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Note / Category</label>
            <input type="text" value={note} onChange={e => setNote(e.target.value)} placeholder="e.g. Electricity bill" className="w-full px-3 py-2 border rounded-lg text-sm" />
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Payment Mode</label>
          <div className="grid grid-cols-3 gap-2">
            {(['cash', 'upi', 'credit'] as const).map(mode => {
              if (mode === 'credit' && tab !== 'sale') return null; // Credit only for sales
              const disabled = mode === 'credit' && !partyId;
              return (
                <button
                  type="button"
                  key={mode}
                  disabled={disabled}
                  onClick={() => setPaymentMode(mode)}
                  className={`py-2 text-sm font-medium rounded-lg capitalize border ${
                    paymentMode === mode ? 'bg-indigo-600 text-white border-indigo-600' :
                    disabled ? 'bg-gray-100 text-gray-400 border-gray-200 cursor-not-allowed' : 'bg-white text-gray-700 border-gray-300'
                  }`}
                >
                  {mode}
                </button>
              );
            })}
          </div>
          {paymentMode === 'credit' && !partyId && <p className="text-xs text-red-500 mt-1">Select a party to offer credit.</p>}
        </div>

        <div className="pt-4">
          <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-3 rounded-xl shadow-md active:bg-indigo-700 transition-colors">
            Save Transaction
          </button>
        </div>
      </form>
    </div>
  );
}
