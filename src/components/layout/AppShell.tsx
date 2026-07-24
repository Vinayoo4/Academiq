import React, { useEffect, useState } from 'react';
import { useHistory, useLocation } from 'react-router-dom';
import { Home, Users, Package, PlusCircle, MoreHorizontal } from 'lucide-react';
import { repo } from '../../db/repository';
import { InstallPrompt } from '../common/InstallPrompt';

export default function AppShell({ children }: { children: React.ReactNode }) {
  const history = useHistory();
  const location = useLocation();
  const [businessName, setBusinessName] = useState<string>('');

  useEffect(() => {
    repo.getBusinessProfile().then(profile => {
      if (profile) setBusinessName(profile.name);
    });
  }, []);

  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: Users, label: 'Parties', path: '/parties' },
    { icon: Package, label: 'Catalog', path: '/catalog' },
    { icon: MoreHorizontal, label: 'Settings', path: '/settings' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <main className="flex-1 overflow-y-auto pb-20">
        {children}
      </main>

      <InstallPrompt />

      <nav className="bg-white border-t border-gray-200 fixed bottom-0 w-full z-20 pb-safe">
        <div className="flex justify-around items-center h-16 px-2">
          {navItems.slice(0, 2).map(item => (
            <button
              key={item.path}
              onClick={() => history.push(item.path)}
              className={`flex flex-col items-center justify-center w-full space-y-1 ${
                location.pathname === item.path ? 'text-indigo-600' : 'text-gray-500'
              }`}
            >
              <item.icon size={20} />
              <span className="text-[10px]">{item.label}</span>
            </button>
          ))}

          <div className="relative -top-5">
            <button
              onClick={() => history.push('/transactions/new?tab=sale')}
              className="bg-indigo-600 text-white rounded-full p-4 shadow-lg flex items-center justify-center hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
            >
              <PlusCircle size={28} />
            </button>
          </div>

          {navItems.slice(2, 4).map(item => (
            <button
              key={item.path}
              onClick={() => history.push(item.path)}
              className={`flex flex-col items-center justify-center w-full space-y-1 ${
                location.pathname.startsWith(item.path) ? 'text-indigo-600' : 'text-gray-500'
              }`}
            >
              <item.icon size={20} />
              <span className="text-[10px]">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    </div>
  );
}
