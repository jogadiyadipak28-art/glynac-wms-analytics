'use client';

import React from 'react';
import { CheckCircle, Database, Clock, Activity } from 'lucide-react';

const metrics = [
  {
    label: 'Task Completion Rate',
    value: '92%',
    change: 3,
    period: 'from last month',
    icon: CheckCircle,
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
    positive: true,
  },
  {
    label: 'Data Quality Score',
    value: '85%',
    change: 2,
    period: 'from last month',
    icon: Database,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    positive: true,
  },
  {
    label: 'Doc Processing Speed',
    value: '2.1 hrs',
    change: -0.4,
    period: 'from last month',
    icon: Clock,
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
    positive: false,
  },
  {
    label: 'System Uptime',
    value: '99.8%',
    change: 0.1,
    period: 'from last month',
    icon: Activity,
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
    positive: true,
  },
];

export default function ProcessMetrics() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric) => {
        const Icon = metric.icon;
        return (
          <div key={metric.label} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500">{metric.label}</p>
                <p className="text-2xl font-semibold text-gray-900 mt-1">{metric.value}</p>
              </div>
              <div className={`w-8 h-8 ${metric.iconBg} rounded-lg flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${metric.iconColor}`} aria-hidden="true" />
              </div>
            </div>
            <p className={`text-sm mt-2 ${metric.positive ? 'text-green-600' : 'text-red-600'}`}>
              {metric.positive ? '+' : ''}{metric.change}% {metric.period}
            </p>
          </div>
        );
      })}
    </div>
  );
}
