'use client';

import React from 'react';
import {
  BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';

const assetData = [
  { asset: 'Equities', weight: 45, returnPct: 12.5 },
  { asset: 'Fixed Income', weight: 30, returnPct: 5.8 },
  { asset: 'Alternatives', weight: 15, returnPct: 9.2 },
  { asset: 'Cash', weight: 10, returnPct: 3.1 },
];

export default function AssetAllocation() {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h4 className="text-base font-semibold text-gray-900">Asset Allocation</h4>
      <p className="text-sm text-gray-500 mb-4">Portfolio breakdown by asset class</p>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={assetData} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis
            type="number"
            tick={{ fontSize: 12 }}
            tickFormatter={(v) => `${v}%`}
          />
          <YAxis
            type="category"
            dataKey="asset"
            tick={{ fontSize: 12 }}
            width={90}
          />
          <Tooltip
            formatter={(value) => [`${value}%`, '']}
            contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
          />
          <Legend />
          <Bar dataKey="weight" fill="#3B82F6" radius={[0, 4, 4, 0]} name="Portfolio Weight" />
          <Bar dataKey="returnPct" fill="#10B981" radius={[0, 4, 4, 0]} name="Return (%)" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
