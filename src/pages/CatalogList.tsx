import React, { useEffect, useState } from 'react';
import { Package, Plus, AlertTriangle } from 'lucide-react';
import { repo } from '../db/repository';
import { CatalogItem } from '../types';

export default function CatalogList() {
  const [items, setItems] = useState<CatalogItem[]>([]);
  const [template, setTemplate] = useState<'shop'|'service'|'membership'|'mixed'>('shop');
  const [activeTab, setActiveTab] = useState<'product'|'service'|'plan'>('product');
  const [showAdd, setShowAdd] = useState(false);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    name: '',
    price: '',
    unit: '',
    kind: 'product' as 'product'|'service'|'plan',
    stockQty: '',
    lowStockThreshold: '',
    durationDays: '30',
  });

  const load = async () => {
    const settings = await repo.getSettings();
    const t = settings?.businessTypeTemplate || 'shop';
    setTemplate(t);
    if (t === 'shop') setActiveTab('product');
    if (t === 'service') setActiveTab('service');
    if (t === 'membership') setActiveTab('plan');
    if (t === 'mixed') setActiveTab('product');

    setForm(f => ({ ...f, kind: (t === 'service' ? 'service' : t === 'membership' ? 'plan' : 'product') }));
    const list = await repo.listCatalogItems();
    setItems(list);
    setLoading(false);
  };

  useEffect(() => {
    load();

  }, []);



  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.price) return;

    await repo.createCatalogItem({
      name: form.name,
      price: Number(form.price),
      kind: form.kind,
      unit: form.unit || undefined,
      stockQty: form.kind === 'product' && form.stockQty ? Number(form.stockQty) : null,
      lowStockThreshold: form.kind === 'product' && form.lowStockThreshold ? Number(form.lowStockThreshold) : null,
      durationDays: form.kind === 'plan' && form.durationDays ? Number(form.durationDays) : null,
      isActive: true
    });

    setShowAdd(false);
    setForm({ name: '', price: '', unit: '', kind: activeTab, stockQty: '', lowStockThreshold: '', durationDays: '30' });
    load();
  };

  const filtered = items.filter(i => i.kind === activeTab);

  if (loading) return <div className="p-4">Loading...</div>;

  return (
    <div className="flex flex-col h-full bg-gray-50 pb-20">
      <div className="bg-white p-4 shadow-sm z-10 sticky top-0">
        <div className="flex justify-between items-center mb-3">
          <h1 className="text-lg font-bold text-gray-900">Catalog</h1>
          <button onClick={() => { setShowAdd(!showAdd); setForm(f => ({ ...f, kind: activeTab })); }} className="text-indigo-600 bg-indigo-50 p-2 rounded-full">
            <Plus size={20} />
          </button>
        </div>
        {template === 'mixed' && (
          <div className="flex border-b border-gray-200">
            {(['product', 'service', 'plan'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => { setActiveTab(tab); setForm(f => ({ ...f, kind: tab })); setShowAdd(false); }}
                className={`flex-1 py-2 text-sm font-medium text-center capitalize ${activeTab === tab ? 'border-b-2 border-indigo-600 text-indigo-600' : 'text-gray-500'}`}
              >
                {tab}s
              </button>
            ))}
          </div>
        )}
      </div>

      {showAdd && (
        <div className="p-4 bg-indigo-50 border-b border-indigo-100">
          <form onSubmit={handleAdd} className="space-y-3">
            <input type="text" required placeholder="Item Name *" value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full px-3 py-2 border rounded text-sm" />
            <div className="flex space-x-2">
              <input type="number" required placeholder="Price (₹) *" value={form.price} onChange={e => setForm({...form, price: e.target.value})} className="flex-1 px-3 py-2 border rounded text-sm" />
              <input type="text" placeholder="Unit (pc, kg, hr)" value={form.unit} onChange={e => setForm({...form, unit: e.target.value})} className="flex-1 px-3 py-2 border rounded text-sm" />
            </div>
            {form.kind === 'product' && (
              <div className="flex space-x-2">
                <input type="number" placeholder="Current Stock" value={form.stockQty} onChange={e => setForm({...form, stockQty: e.target.value})} className="flex-1 px-3 py-2 border rounded text-sm" />
                <input type="number" placeholder="Low Stock Alert at" value={form.lowStockThreshold} onChange={e => setForm({...form, lowStockThreshold: e.target.value})} className="flex-1 px-3 py-2 border rounded text-sm" />
              </div>
            )}
            {form.kind === 'plan' && (
              <select value={form.durationDays} onChange={e => setForm({...form, durationDays: e.target.value})} className="w-full px-3 py-2 border rounded text-sm">
                <option value="30">1 Month</option>
                <option value="90">3 Months</option>
                <option value="180">6 Months</option>
                <option value="365">1 Year</option>
              </select>
            )}
            <div className="flex justify-end space-x-2">
              <button type="button" onClick={() => setShowAdd(false)} className="px-3 py-1.5 text-sm text-gray-600">Cancel</button>
              <button type="submit" className="px-3 py-1.5 text-sm bg-indigo-600 text-white rounded">Save</button>
            </div>
          </form>
        </div>
      )}

      <div className="flex-1 p-3 space-y-2">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center mt-20 text-gray-500">
            <Package size={48} className="mb-4 text-gray-300" />
            <p className="text-sm">No {activeTab}s found.</p>
          </div>
        ) : (
          filtered.map(item => (
            <div key={item.id} className="bg-white p-4 rounded-lg shadow-sm border border-gray-100 flex justify-between items-center">
              <div>
                <div className="font-semibold text-gray-900 flex items-center">
                  {item.name}
                  {item.kind === 'product' && item.stockQty !== null && item.lowStockThreshold !== null && item.stockQty !== undefined && item.lowStockThreshold !== undefined && item.stockQty <= item.lowStockThreshold && (
                    <span className="ml-2 inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-red-100 text-red-800">
                      <AlertTriangle size={10} className="mr-1"/> Low Stock
                    </span>
                  )}
                </div>
                <div className="text-xs text-gray-500">
                  {item.kind === 'product' && item.stockQty !== null && item.stockQty !== undefined && <span>Stock: {item.stockQty} {item.unit} • </span>}
                  {item.kind === 'plan' && <span>{item.durationDays} days • </span>}
                  ₹{item.price} {item.unit ? `per ${item.unit}` : ''}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
