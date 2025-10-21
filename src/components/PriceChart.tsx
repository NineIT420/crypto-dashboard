'use client';

import { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

interface PriceChartProps {
  data: [number, number][]; // [timestamp, price]
  coinName?: string;
}

export default function PriceChart({ data }: PriceChartProps) {
  const [zoomLevel, setZoomLevel] = useState(100); // 100% = normal, 200% = zoomed in 2x
  
  const chartData = data.map(([timestamp, price]) => ({
    time: new Date(timestamp).toLocaleDateString(),
    price: price,
    timestamp,
  }));

  const minPrice = Math.min(...data.map(([, price]) => price));
  const maxPrice = Math.max(...data.map(([, price]) => price));
  const priceRange = maxPrice - minPrice;
  const avgPrice = (minPrice + maxPrice) / 2;
  
  // Ensure minimum 1% range for visibility of small changes
  const minVisibleRange = avgPrice * 0.01;
  const effectiveRange = Math.max(priceRange, minVisibleRange);
  
  // Use 15% padding on the effective range for better visibility
  const padding = effectiveRange * 0.15;

  // Calculate chart width based on zoom level
  const chartWidth = `${zoomLevel}%`;

  const handleZoomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setZoomLevel(parseInt(e.target.value));
  };

  return (
    <div className="w-full bg-white rounded-lg p-4">
      {/* Zoom Control */}
      <div className="mb-4 bg-gray-50 p-4 rounded-lg border border-gray-200">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
            </svg>
            <label className="text-sm font-semibold text-gray-700">
              Zoom: {zoomLevel}%
            </label>
          </div>
          <input
            type="range"
            min="50"
            max="300"
            step="10"
            value={zoomLevel}
            onChange={handleZoomChange}
            className="flex-1 h-2 bg-gray-200 rounded-lg cursor-pointer"
            title="Drag to zoom chart"
          />
          <div className="flex gap-2">
            <button
              onClick={() => setZoomLevel(Math.max(50, zoomLevel - 25))}
              className="px-3 py-1.5 text-sm font-medium bg-white hover:bg-gray-100 border border-gray-300 rounded-md transition-colors shadow-sm"
              title="Zoom out"
            >
              −
            </button>
            <button
              onClick={() => setZoomLevel(100)}
              className="px-3 py-1.5 text-sm font-medium bg-white hover:bg-gray-100 border border-gray-300 rounded-md transition-colors shadow-sm"
              title="Reset to 100%"
            >
              Reset
            </button>
            <button
              onClick={() => setZoomLevel(Math.min(300, zoomLevel + 25))}
              className="px-3 py-1.5 text-sm font-medium bg-white hover:bg-gray-100 border border-gray-300 rounded-md transition-colors shadow-sm"
              title="Zoom in"
            >
              +
            </button>
          </div>
        </div>
        
        {/* Preset Zoom Levels */}
        <div className="mt-3 flex items-center gap-2">
          <span className="text-xs text-gray-600">Quick zoom:</span>
          {[50, 75, 100, 150, 200, 300].map((level) => (
            <button
              key={level}
              onClick={() => setZoomLevel(level)}
              className={`px-2 py-1 text-xs rounded transition-colors ${
                zoomLevel === level
                  ? 'bg-blue-600 text-white font-semibold'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              {level}%
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable Chart Container */}
      <div className="w-full h-[400px] overflow-x-auto overflow-y-hidden border border-gray-200 rounded-lg chart-scrollbar">
        <div style={{ width: chartWidth, minWidth: '100%', height: '100%' }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
          <XAxis
            dataKey="time"
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
            tickFormatter={(value) => {
              const date = new Date(chartData.find(d => d.time === value)?.timestamp || 0);
              return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' });
            }}
          />
          <YAxis
            stroke="#6b7280"
            style={{ fontSize: '12px' }}
            domain={[
              Math.max(0, minPrice - padding),
              maxPrice + padding
            ]}
            tickFormatter={(value) => `$${value.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 6
            })}`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e5e7eb',
              borderRadius: '8px',
            }}
            labelFormatter={(label, payload) => {
              if (payload && payload[0]) {
                const date = new Date(payload[0].payload.timestamp);
                return date.toLocaleString();
              }
              return label;
            }}
            formatter={(value: number) => [`$${value.toLocaleString(undefined, {
              minimumFractionDigits: 2,
              maximumFractionDigits: 8
            })}`, 'Price']}
          />
          <Line
            type="monotone"
            dataKey="price"
            stroke="#3b82f6"
            strokeWidth={2.5}
            dot={false}
            animationDuration={300}
            strokeLinecap="round"
          />
        </LineChart>
      </ResponsiveContainer>
        </div>
      </div>
      
      {/* Helper Text */}
      <div className="mt-3 flex items-center justify-center gap-2 text-xs text-gray-600 bg-blue-50 border border-blue-200 rounded-md p-2">
        <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        {zoomLevel > 100 
          ? 'Scroll horizontally inside the chart to explore the data' 
          : zoomLevel < 100
          ? 'Chart is compressed - zoom in to see more details'
          : 'Zoom in to see details, zoom out for overview'
        }
      </div>
    </div>
  );
}

