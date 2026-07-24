import React from 'react';
import { format } from 'date-fns';

export function DeskHeader({ businessName, summaryText }: { businessName: string, summaryText: string }) {
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
  const today = format(new Date(), 'EEEE, d MMM');

  return (
    <div className="bg-white px-4 py-3 shadow-sm sticky top-0 z-10 flex flex-col">
      <div className="flex justify-between items-center mb-1">
        <h1 className="text-lg font-bold text-gray-900 truncate">{businessName}</h1>
        <div className="flex items-center space-x-1 bg-green-50 px-2 py-0.5 rounded-full border border-green-100">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-[10px] text-green-700 font-medium tracking-wide">Local</span>
        </div>
      </div>
      <div className="text-xs text-gray-500 mb-2">{greeting} • {today}</div>
      {summaryText && <div className="text-xs font-medium text-indigo-700 bg-indigo-50 px-2 py-1 rounded inline-block w-fit">{summaryText}</div>}
    </div>
  );
}
