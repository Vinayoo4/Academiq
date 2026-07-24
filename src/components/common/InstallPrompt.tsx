import React, { useEffect, useState } from 'react';

export function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handler = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      // Logic for 2nd visit could be implemented with localStorage
      const visits = parseInt(localStorage.getItem('bizdesk_visits') || '0');
      if (visits > 1) {
        setShow(true);
      }
      localStorage.setItem('bizdesk_visits', (visits + 1).toString());
    };

    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === 'accepted') {
      setShow(false);
    }
    setDeferredPrompt(null);
  };

  if (!show) return null;

  return (
    <div className="fixed bottom-20 left-4 right-4 bg-indigo-600 text-white p-4 rounded-xl shadow-lg z-50 flex items-center justify-between">
      <div>
        <p className="font-bold text-sm">Install Business Desk</p>
        <p className="text-xs opacity-90">Add to home screen for fast offline access</p>
      </div>
      <div className="flex space-x-2">
        <button onClick={() => setShow(false)} className="px-3 py-1.5 text-xs bg-indigo-700 rounded-lg font-medium">Not Now</button>
        <button onClick={handleInstall} className="px-3 py-1.5 text-xs bg-white text-indigo-600 rounded-lg font-bold shadow-sm">Install</button>
      </div>
    </div>
  );
}
