import React, { useEffect, useState } from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import { Search, Plus, Users } from 'lucide-react';
import { repo } from '../db/repository';
import { Party } from '../types';

export default function PartiesList() {
  const history = useHistory();
  const location = useLocation();
  const [parties, setParties] = useState<Party[]>([]);
  const [search, setSearch] = useState('');
  const [showAdd, setShowAdd] = useState(false);
  const [newParty, setNewParty] = useState({ name: '', phone: '', type: 'customer' as 'customer'|'member'|'supplier' });

  const loadParties = async () => {
    const list = await repo.listParties();
    setParties(list);
  };

  useEffect(() => {
    loadParties();

  }, [location]);



  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newParty.name) return;
    await repo.createParty({ ...newParty, balance: 0 });
    setShowAdd(false);
    setNewParty({ name: '', phone: '', type: 'customer' });
    loadParties();
  };

  const filtered = parties.filter(p => p.name.toLowerCase().includes(search.toLowerCase()) || p.phone?.includes(search));

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(Math.abs(amount));
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="p-4 bg-white shadow-sm z-10 sticky top-0">
        <div className="flex justify-between items-center mb-3">
          <h1 className="text-lg font-bold text-gray-900">Parties</h1>
          <button onClick={() => setShowAdd(!showAdd)} className="text-indigo-600 bg-indigo-50 p-2 rounded-full hover:bg-indigo-100">
            <Plus size={20} />
          </button>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search name or phone..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {showAdd && (
        <div className="p-4 bg-indigo-50 border-b border-indigo-100">
          <form onSubmit={handleAdd} className="space-y-3">
            <input
              type="text" required placeholder="Name *" value={newParty.name}
              onChange={e => setNewParty({...newParty, name: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
            />
            <input
              type="tel" placeholder="Phone" value={newParty.phone}
              onChange={e => setNewParty({...newParty, phone: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"
            />
            <div className="flex justify-end space-x-2">
              <button type="button" onClick={() => setShowAdd(false)} className="px-3 py-1.5 text-sm text-gray-600">Cancel</button>
              <button type="submit" className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded-md">Save</button>
            </div>
          </form>
        </div>
      )}

      <div className="flex-1 overflow-y-auto p-2">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center mt-20 text-gray-500">
            <Users size={48} className="mb-4 text-gray-300" />
            <p className="text-sm mb-4">No parties found.</p>
            <button onClick={() => setShowAdd(true)} className="px-4 py-2 bg-indigo-600 text-white text-sm rounded-lg">Add your first party</button>
          </div>
        ) : (
          <div className="space-y-2">
            {filtered.map(party => (
              <div
                key={party.id}
                onClick={() => history.push(`/parties/${party.id}`)}
                className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex justify-between items-center cursor-pointer active:bg-gray-50"
              >
                <div>
                  <div className="font-semibold text-gray-900">{party.name}</div>
                  <div className="text-xs text-gray-500">{party.phone || 'No phone'}</div>
                </div>
                <div className="text-right">
                  <div className={`font-bold ${party.balance > 0 ? 'text-red-600' : party.balance < 0 ? 'text-emerald-600' : 'text-gray-400'}`}>
                    {formatCurrency(party.balance)}
                  </div>
                  <div className="text-[10px] text-gray-500 uppercase">
                    {party.balance > 0 ? 'You will get' : party.balance < 0 ? 'You will give' : 'Settled'}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
