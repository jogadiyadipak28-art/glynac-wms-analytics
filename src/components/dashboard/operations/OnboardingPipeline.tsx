'use client';

import React from 'react';
import {
  BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';

const pipelineData = [
  { stage: 'New Prospects', current: 23, target: 30 },
  { stage: 'Document Collection', current: 15, target: 25 },
  { stage: 'Account Setup', current: 8, target: 18 },
  { stage: 'Ready to Activate', current: 5, target: 15 },
];

export default function OnboardingPipeline() {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h4 className="text-base font-semibold text-gray-900">Onboarding Pipeline</h4>
      <p className="text-sm text-gray-500 mb-4">Client onboarding progress by stage</p>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={pipelineData} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis type="number" tick={{ fontSize: 12 }} />
          <YAxis
            type="category"
            dataKey="stage"
            tick={{ fontSize: 12 }}
            width={120}
          />
          <Tooltip
            contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb' }}
          />
          <Legend />
          <Bar dataKey="current" fill="#3B82F6" radius={[0, 4, 4, 0]} name="Current" />
          <Bar dataKey="target" fill="#D1D5DB" radius={[0, 4, 4, 0]} name="Target" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
