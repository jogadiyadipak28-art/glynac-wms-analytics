'use client';

import React from 'react';
import {
  AreaChart, Area, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';

const aumGrowthData = [
  { month: 'Jan', aum: 4.2 },
  { month: 'Feb', aum: 4.5 },
  { month: 'Mar', aum: 4.3 },
  { month: 'Apr', aum: 4.8 },
  { month: 'May', aum: 5.0 },
  { month: 'Jun', aum: 5.2 },
  { month: 'Jul', aum: 5.5 },
  { month: 'Aug', aum: 5.8 },
];

const advisorPerformanceData = [
  { name: 'M. Chen', clients: 78, aum: 124.2 },
  { name: 'S. Williams', clients: 65, aum: 98.7 },
  { name: 'D. Rodriguez', clients: 52, aum: 87.3 },
  { name: 'E. Johnson', clients: 48, aum: 76.8 },
  { name: 'J. Thompson', clients: 42, aum: 65.4 },
];

export default function PerformanceAnalytics() {
  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance Analytics</h3>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* AUM Growth Trend */}
        <div className="bg-white rounded-lg shadow p-6">
          <h4 className="text-base font-semibold text-gray-900 mb-4">AUM Growth Trend</h4>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={aumGrowthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} />
              <YAxis
                tick={{ fontSize: 12 }}
                tickFormatter={(v) => `$${v}B`}
              />
              <Tooltip
                formatter={(value) => [`$${value}B`, 'AUM']}
                contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
              />
              <Area
                type="monotone"
                dataKey="aum"
                stroke="#3B82F6"
                fill="#93C5FD"
                fillOpacity={0.3}
                strokeWidth={2}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Advisor Performance Comparison */}
        <div className="bg-white rounded-lg shadow p-6">
          <h4 className="text-base font-semibold text-gray-900 mb-4">Advisor Performance Comparison</h4>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={advisorPerformanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip
                contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
              />
              <Bar dataKey="aum" fill="#3B82F6" radius={[4, 4, 0, 0]} name="AUM ($M)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
