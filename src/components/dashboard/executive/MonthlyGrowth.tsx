'use client';

import React from 'react';
import {
  LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';

const monthlyData = [
  { month: 'Jan', clients: 2200, revenue: 3.8 },
  { month: 'Feb', clients: 2350, revenue: 4.0 },
  { month: 'Mar', clients: 2400, revenue: 4.2 },
  { month: 'Apr', clients: 2500, revenue: 4.5 },
  { month: 'May', clients: 2600, revenue: 4.8 },
  { month: 'Jun', clients: 2700, revenue: 5.1 },
  { month: 'Jul', clients: 2780, revenue: 5.4 },
  { month: 'Aug', clients: 2847, revenue: 5.8 },
];

export default function MonthlyGrowth() {
  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Monthly Growth Trends</h3>
      <div className="bg-white rounded-lg shadow p-6">
        <h4 className="text-base font-semibold text-gray-900 mb-4">Clients &amp; Revenue Growth</h4>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} />
            <YAxis
              yAxisId="left"
              tick={{ fontSize: 12 }}
              tickFormatter={(v) => `${v}`}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              tick={{ fontSize: 12 }}
              tickFormatter={(v) => `$${v}B`}
            />
            <Tooltip
              contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
            />
            <Legend />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="clients"
              stroke="#3B82F6"
              strokeWidth={2}
              dot={{ r: 4 }}
              name="Clients"
            />
            <Line
              yAxisId="right"
              type="monotone"
              dataKey="revenue"
              stroke="#10B981"
              strokeWidth={2}
              dot={{ r: 4 }}
              name="Revenue ($B)"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
