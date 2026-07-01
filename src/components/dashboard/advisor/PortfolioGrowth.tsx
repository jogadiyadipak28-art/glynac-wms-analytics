'use client';

import React from 'react';
import {
  BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';

const portfolioData = [
  { month: 'Jan', aum: 135 },
  { month: 'Feb', aum: 142 },
  { month: 'Mar', aum: 145 },
  { month: 'Apr', aum: 148 },
  { month: 'May', aum: 155 },
  { month: 'Jun', aum: 162 },
  { month: 'Jul', aum: 170 },
  { month: 'Aug', aum: 184.7 },
];

export default function PortfolioGrowth() {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h4 className="text-base font-semibold text-gray-900">Portfolio Growth</h4>
      <p className="text-sm text-gray-500 mb-4">AUM progression over time</p>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={portfolioData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} />
          <YAxis
            tick={{ fontSize: 12 }}
            tickFormatter={(v) => `$${v}M`}
          />
          <Tooltip
            formatter={(value) => [`$${value}M`, 'AUM']}
            contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
          />
          <Bar dataKey="aum" fill="#3B82F6" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
