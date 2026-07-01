'use client';

import React from 'react';
import { TrendingUp, TrendingDown, Users, Shield } from 'lucide-react';

const metrics = [
  {
    label: 'Total AUM',
    value: '$184.7M',
    change: 12.4,
    period: 'from last month',
    icon: TrendingUp,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-600',
    positive: true,
  },
  {
    label: 'Avg. Return',
    value: '8.2%',
    change: 1.5,
    period: 'from last month',
    icon: TrendingUp,
    iconBg: 'bg-green-100',
    iconColor: 'text-green-600',
    positive: true,
  },
  {
    label: 'Active Clients',
    value: '187',
    change: 8,
    period: 'from last month',
    icon: Users,
    iconBg: 'bg-purple-100',
    iconColor: 'text-purple-600',
    positive: true,
  },
  {
    label: 'Risk Score',
    value: '4.2',
    change: 0.3,
    period: 'from last month',
    icon: Shield,
    iconBg: 'bg-orange-100',
    iconColor: 'text-orange-600',
    positive: false,
  },
];

export default function PortfolioSummary() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric) => {
        const Icon = metric.icon;
        const ChangeIcon = metric.positive ? TrendingUp : TrendingDown;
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
            <div className="mt-3 flex items-center">
              <ChangeIcon className={`w-4 h-4 ${metric.positive ? 'text-green-600' : 'text-red-600'} mr-1`} />
              <span className={`text-sm ${metric.positive ? 'text-green-600' : 'text-red-600'}`}>
                {metric.change}%
              </span>
              <span className="text-sm text-gray-500 ml-1">{metric.period}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
