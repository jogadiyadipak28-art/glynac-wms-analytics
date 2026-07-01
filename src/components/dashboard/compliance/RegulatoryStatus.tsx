'use client';

import React from 'react';
import { Shield, AlertTriangle, CheckCircle, FileText } from 'lucide-react';

const metrics = [
  {
    label: 'Compliance Score',
    value: '94%',
    change: 2,
    period: 'from last month',
    icon: Shield,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    positive: true,
  },
  {
    label: 'Open Issues',
    value: '8',
    change: -3,
    period: 'from last month',
    icon: AlertTriangle,
    iconBg: 'bg-red-100',
    iconColor: 'text-red-600',
    positive: false,
  },
  {
    label: 'Deadlines Met',
    value: '97%',
    change: 1,
    period: 'from last month',
    icon: CheckCircle,
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
    positive: true,
  },
  {
    label: 'Audit Findings',
    value: '3',
    change: -2,
    period: 'from last month',
    icon: FileText,
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
    positive: false,
  },
];

export default function RegulatoryStatus() {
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
            <p className={`text-sm mt-2 ${metric.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {metric.change >= 0 ? '+' : ''}{metric.change}% {metric.period}
            </p>
          </div>
        );
      })}
    </div>
  );
}
