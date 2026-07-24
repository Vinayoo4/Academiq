import React, { useEffect, useState, useRef } from 'react';
import { useHistory } from 'react-router-dom';
import { Save, Download, Upload, AlertTriangle, LogOut } from 'lucide-react';
import { repo } from '../db/repository';
import { db } from '../db/db';

export default function Settings() {
  const history = useHistory();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [profile, setProfile] = useState<any>(null);
  const [settings, setSettings] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const load = async () => {
    const p = await repo.getBusinessProfile();
    const s = await repo.getSettings();
    setProfile(p);
    setSettings(s);
    setLoading(false);
  };

  useEffect(() => {
    load();

  }, []);



  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await repo.saveBusinessProfile(profile);
    await repo.saveSettings(settings);
    setSaving(false);
    alert('Settings saved successfully');
  };

  const handleExport = async () => {
    try {
      const exportData = {
        businessProfile: await db.businessProfile.toArray(),
        parties: await db.parties.toArray(),
        catalogItems: await db.catalogItems.toArray(),
        transactions: await db.transactions.toArray(),
        planBindings: await db.planBindings.toArray(),
        appSettings: await db.appSettings.toArray(),
      };
      const json = JSON.stringify(exportData);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `UniversalBusinessDesk_Backup_${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);

      const updatedSettings = { ...settings, lastBackupAt: new Date().toISOString() };
      await repo.saveSettings(updatedSettings);
      setSettings(updatedSettings);
    } catch (e) {
      alert('Failed to export data');
    }
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!window.confirm('WARNING: Importing data will overwrite ALL current data on this device. Continue?')) {
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const json = event.target?.result as string;
        const data = JSON.parse(json);

        // Validation check
        if (!data.businessProfile || !data.appSettings) throw new Error('Invalid backup file');

        await db.transaction('rw', db.businessProfile, db.parties, db.catalogItems, db.transactions, db.planBindings, db.appSettings, async () => {
          await db.businessProfile.clear();
          await db.parties.clear();
          await db.catalogItems.clear();
          await db.transactions.clear();
          await db.planBindings.clear();
          await db.appSettings.clear();

          if (data.businessProfile.length > 0) await db.businessProfile.bulkAdd(data.businessProfile);
          if (data.parties.length > 0) await db.parties.bulkAdd(data.parties);
          if (data.catalogItems.length > 0) await db.catalogItems.bulkAdd(data.catalogItems);
          if (data.transactions.length > 0) await db.transactions.bulkAdd(data.transactions);
          if (data.planBindings.length > 0) await db.planBindings.bulkAdd(data.planBindings);
          if (data.appSettings.length > 0) await db.appSettings.bulkAdd(data.appSettings);
        });

        alert('Data imported successfully');
        window.location.reload();
      } catch (err) {
        alert('Failed to import data. The file might be corrupted.');
      }
      if (fileInputRef.current) fileInputRef.current.value = '';
    };
    reader.readAsText(file);
  };

  const handleClearData = async () => {
    if (window.confirm('DANGER: This will permanently delete ALL business data from this device. Are you absolutely sure?')) {
      if (window.confirm('FINAL WARNING: All parties, transactions, and settings will be lost. Proceed?')) {
        await repo.clearAllData();
        window.location.href = '/';
      }
    }
  };

  if (loading) return <div className="p-4">Loading...</div>;

  return (
    <div className="flex flex-col h-full bg-gray-50 pb-20 overflow-y-auto">
      <div className="bg-white p-4 shadow-sm sticky top-0 z-10">
        <h1 className="text-lg font-bold text-gray-900">Settings</h1>
      </div>

      <div className="p-4 space-y-6">
        {/* Profile Settings */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-sm font-semibold text-gray-800 mb-4">Business Profile</h2>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Business Name</label>
              <input type="text" required value={profile.name} onChange={e => setProfile({...profile, name: e.target.value})} className="w-full px-3 py-2 border rounded-md text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Owner Name</label>
              <input type="text" required value={profile.ownerName} onChange={e => setProfile({...profile, ownerName: e.target.value})} className="w-full px-3 py-2 border rounded-md text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Phone</label>
              <input type="tel" required value={profile.phone} onChange={e => setProfile({...profile, phone: e.target.value})} className="w-full px-3 py-2 border rounded-md text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">UPI ID</label>
              <input type="text" value={profile.upiId || ''} onChange={e => setProfile({...profile, upiId: e.target.value})} className="w-full px-3 py-2 border rounded-md text-sm" placeholder="e.g. name@bank" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Business Template</label>
              <select value={settings.businessTypeTemplate} onChange={e => setSettings({...settings, businessTypeTemplate: e.target.value})} className="w-full px-3 py-2 border rounded-md text-sm bg-white">
                <option value="shop">Shop (Products)</option>
                <option value="service">Service</option>
                <option value="membership">Membership (Gym, Tuition)</option>
                <option value="mixed">Mixed</option>
              </select>
            </div>
            <button type="submit" disabled={saving} className="w-full flex items-center justify-center space-x-2 bg-indigo-600 text-white py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50">
              <Save size={16} /> <span>{saving ? 'Saving...' : 'Save Profile'}</span>
            </button>
          </form>
        </div>

        {/* Data Management */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <h2 className="text-sm font-semibold text-gray-800 mb-1">Data Management</h2>
          <p className="text-xs text-gray-500 mb-4">All data is stored locally on this device. Back up regularly.</p>

          <div className="space-y-3">
            <button onClick={handleExport} className="w-full flex items-center justify-between p-3 border border-indigo-200 bg-indigo-50 text-indigo-700 rounded-lg hover:bg-indigo-100">
              <div className="flex items-center space-x-2">
                <Download size={18} />
                <span className="text-sm font-medium">Export Backup (JSON)</span>
              </div>
              {settings.lastBackupAt && (
                <span className="text-[10px] bg-white px-2 py-1 rounded">Last: {new Date(settings.lastBackupAt).toLocaleDateString()}</span>
              )}
            </button>

            <input type="file" accept=".json" className="hidden" ref={fileInputRef} onChange={handleImport} />
            <button onClick={() => fileInputRef.current?.click()} className="w-full flex items-center space-x-2 p-3 border border-gray-200 text-gray-700 rounded-lg hover:bg-gray-50">
              <Upload size={18} />
              <span className="text-sm font-medium">Import Backup</span>
            </button>
          </div>
        </div>

        {/* Danger Zone */}
        <div className="bg-red-50 p-4 rounded-xl shadow-sm border border-red-100">
          <h2 className="text-sm font-semibold text-red-800 flex items-center space-x-2 mb-2">
            <AlertTriangle size={16} /> <span>Danger Zone</span>
          </h2>
          <button onClick={handleClearData} className="w-full flex items-center justify-center space-x-2 py-2 border border-red-200 text-red-600 bg-white rounded-lg text-sm font-medium hover:bg-red-50 mt-2">
            <LogOut size={16} /> <span>Clear All Data</span>
          </button>
        </div>

        <div className="text-center text-xs text-gray-400 pb-4">
          Universal Business Desk v1.0.0<br/>Local-First Architecture
        </div>
      </div>
    </div>
  );
}
