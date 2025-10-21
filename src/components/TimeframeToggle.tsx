'use client';

import { Timeframe } from '@/types/coin';

interface TimeframeToggleProps {
  timeframe: Timeframe;
  onChange: (timeframe: Timeframe) => void;
}

export default function TimeframeToggle({ timeframe, onChange }: TimeframeToggleProps) {
  return (
    <div className="inline-flex rounded-xl border-2 border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100 p-1 shadow-lg">
      <button
        onClick={() => onChange('24h')}
        className={`px-6 py-3 rounded-lg text-sm font-bold transition-all transform ${
          timeframe === '24h'
            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105'
            : 'text-gray-700 hover:bg-white hover:shadow-md hover:scale-102'
        }`}
      >
        <span className="flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          24h
        </span>
      </button>
      <button
        onClick={() => onChange('7d')}
        className={`px-6 py-3 rounded-lg text-sm font-bold transition-all transform ${
          timeframe === '7d'
            ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg scale-105'
            : 'text-gray-700 hover:bg-white hover:shadow-md hover:scale-102'
        }`}
      >
        <span className="flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          7d
        </span>
      </button>
    </div>
  );
}


