import React from 'react';

export function UpdateBanner({ needRefresh, updateServiceWorker, close }: any) {
  if (!needRefresh) return null;
  return (
    <div className="fixed bottom-0 w-full p-4 bg-indigo-600 text-white flex justify-between items-center z-50 shadow-lg">
      <span className="text-sm font-medium">New version available!</span>
      <div className="space-x-3">
        <button className="text-sm opacity-80" onClick={close}>Dismiss</button>
        <button className="text-sm font-bold bg-white text-indigo-600 px-3 py-1 rounded" onClick={() => updateServiceWorker(true)}>Update</button>
      </div>
    </div>
  );
}
