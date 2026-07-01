'use client';

import React from 'react';

const onboardingData = [
  { label: 'New Prospects', value: 23, color: 'text-gray-900' },
  { label: 'Documentation Collection', value: 15, color: 'text-gray-900' },
  { label: 'Account Setup', value: 8, color: 'text-gray-900' },
  { label: 'Ready to Activate', value: 5, color: 'text-green-600' },
];

const taskData = [
  { label: 'Pending Tasks', value: 127, color: 'text-gray-900' },
  { label: 'In Progress', value: 89, color: 'text-blue-600' },
  { label: 'Completed Today', value: 234, color: 'text-green-600' },
  { label: 'Overdue', value: 12, color: 'text-red-600' },
];

const intelligenceData = [
  {
    label: 'High Engagement',
    subtitle: 'Weekly+ communication',
    value: '1,847',
    bg: 'bg-green-50',
    valueColor: 'text-green-600',
  },
  {
    label: 'At Risk',
    subtitle: 'No contact 30+ days',
    value: '156',
    bg: 'bg-yellow-50',
    valueColor: 'text-yellow-600',
  },
  {
    label: 'High Risk',
    subtitle: 'Declining sentiment',
    value: '23',
    bg: 'bg-red-50',
    valueColor: 'text-red-600',
  },
];

export default function OperationalMetrics() {
  return (
    <div className="mb-8">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Operational Metrics</h3>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Onboarding Pipeline Status */}
        <div className="bg-white rounded-lg shadow p-6">
          <h4 className="text-base font-semibold text-gray-900 mb-4">Onboarding Pipeline Status</h4>
          <div className="space-y-3">
            {onboardingData.map((item) => (
              <div key={item.label} className="flex justify-between items-center">
                <span className="text-sm text-gray-600">{item.label}</span>
                <span className={`text-sm font-medium ${item.color}`}>{item.value}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">Avg. Onboarding Time</span>
              <span className="text-sm font-semibold text-blue-600">14 days</span>
            </div>
          </div>
        </div>

        {/* Task Management Status */}
        <div className="bg-white rounded-lg shadow p-6">
          <h4 className="text-base font-semibold text-gray-900 mb-4">Task Management Status</h4>
          <div className="space-y-3">
            {taskData.map((item) => (
              <div key={item.label} className="flex justify-between items-center">
                <span className="text-sm text-gray-600">{item.label}</span>
                <span className={`text-sm font-medium ${item.color}`}>{item.value}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t">
            <div className="flex justify-between items-center">
              <span className="text-sm font-medium text-gray-700">Avg. Completion Time</span>
              <span className="text-sm font-semibold text-blue-600">2.4 hrs</span>
            </div>
          </div>
        </div>

        {/* Client Intelligence Summary */}
        <div className="bg-white rounded-lg shadow p-6">
          <h4 className="text-base font-semibold text-gray-900 mb-4">Client Intelligence Summary</h4>
          <div className="space-y-4">
            {intelligenceData.map((item) => (
              <div key={item.label} className={`flex justify-between items-center p-3 ${item.bg} rounded-lg`}>
                <div>
                  <p className="text-sm font-medium text-gray-900">{item.label}</p>
                  <p className="text-xs text-gray-600">{item.subtitle}</p>
                </div>
                <span className={`text-lg font-semibold ${item.valueColor}`}>{item.value}</span>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Avg. Satisfaction Score</span>
              <span className="font-medium text-gray-900">4.6/5</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Response Rate</span>
              <span className="font-medium text-blue-600">94.2%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
