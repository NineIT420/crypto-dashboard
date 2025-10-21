'use client';

import { LineChart, Line, ResponsiveContainer, YAxis } from 'recharts';

interface SparklineProps {
  data: number[];
  isPositive: boolean;
}

export default function Sparkline({ data, isPositive }: SparklineProps) {
  const chartData = data.map((value, index) => ({
    index,
    value,
  }));

  // Calculate domain to make even tiny changes visible
  const minValue = Math.min(...data);
  const maxValue = Math.max(...data);
  const range = maxValue - minValue;
  
  // If range is very small (< 1% of average), amplify it
  const avgValue = (minValue + maxValue) / 2;
  const minRange = avgValue * 0.02; // Minimum 2% range for visibility
  
  const effectiveRange = Math.max(range, minRange);
  const centerValue = (minValue + maxValue) / 2;
  
  // Create a domain that makes changes visible
  const domainMin = centerValue - (effectiveRange * 0.6);
  const domainMax = centerValue + (effectiveRange * 0.6);

  return (
    <ResponsiveContainer width="100%" height={40}>
      <LineChart data={chartData}>
        <YAxis 
          domain={[domainMin, domainMax]} 
          hide={true}
        />
        <Line
          type="monotone"
          dataKey="value"
          stroke={isPositive ? '#10b981' : '#ef4444'}
          strokeWidth={2}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}


