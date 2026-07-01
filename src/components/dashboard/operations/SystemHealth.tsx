'use client';

import React from 'react';
import { CheckCircle, RefreshCw } from 'lucide-react';

const systemsTop = [
  {
    name: 'HubSpot CRM',
    lastSync: '2024-03-15 10:30 AM',
    status: 'connected',
    statusColor: 'text-green-600 bg-green-50',
    icon: CheckCircle,
    iconColor: 'text-green-500',
  },
  {
    name: 'Addepar',
    lastSync: '2024-03-15 10:28 AM',
    status: 'connected',
    statusColor: 'text-green-600 bg-green-50',
    icon: CheckCircle,
    iconColor: 'text-green-500',
  },
  {
    name: 'eMoney',
    lastSync: '2024-03-15 09:45 AM',
    status: 'syncing',
    statusColor: 'text-yellow-600 bg-yellow-50',
    icon: RefreshCw,
    iconColor: 'text-yellow-500',
  },
  {
    name: 'Schwab',
    lastSync: '2024-03-15 10:32 AM',
    status: 'connected',
    statusColor: 'text-green-600 bg-green-50',
    icon: CheckCircle,
    iconColor: 'text-green-500',
  },
];

interface SystemHealthProps {
  title?: string;
  subtitle?: string;
  issueCount?: number;
}

export default function SystemHealth({ 
  title = 'System Integration Health',
  subtitle = '3/4 systems connected',
  issueCount = 0
}: SystemHealthProps) {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="text-base font-semibold text-gray-900">{title}</h4>
          <p className="text-sm text-gray-500">{subtitle}</p>
        </div>
        <span className={`text-sm font-medium px-3 py-1 rounded-full ${
          issueCount > 0 ? 'text-red-600 bg-red-50' : 'text-green-600 bg-green-50'
        }`}>
          {issueCount} issues
        </span>
      </div>
      <div className="space-y-4">
        {systemsTop.map((system) => {
          const Icon = system.icon;
          return (
            <div key={system.name} className="flex items-center justify-between py-2">
              <div className="flex items-center space-x-3">
                <Icon className={`w-5 h-5 ${system.iconColor}`} />
                <div>
                  <p className="text-sm font-medium text-gray-900">{system.name}</p>
                  <p className="text-xs text-gray-500">Last sync: {system.lastSync}</p>
                </div>
              </div>
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${system.statusColor}`}>
                {system.status}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
