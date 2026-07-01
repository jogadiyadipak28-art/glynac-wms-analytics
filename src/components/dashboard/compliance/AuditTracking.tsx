'use client';

import React from 'react';
import { CheckCircle, Clock } from 'lucide-react';

const auditItems = [
  {
    title: 'Client KYC Updated',
    person: 'Sarah Chen',
    date: '3/15/2024',
    status: 'completed',
    statusColor: 'text-green-600 bg-green-50',
    icon: CheckCircle,
    iconColor: 'text-green-500',
  },
  {
    title: 'Trade Review',
    person: 'Compliance Team',
    date: '3/14/2024',
    status: 'completed',
    statusColor: 'text-green-600 bg-green-50',
    icon: CheckCircle,
    iconColor: 'text-green-500',
  },
  {
    title: 'Document Verification',
    person: 'John Smith',
    date: '3/14/2024',
    status: 'pending',
    statusColor: 'text-yellow-600 bg-yellow-50',
    icon: Clock,
    iconColor: 'text-yellow-500',
  },
  {
    title: 'Risk Assessment',
    person: 'System',
    date: '3/13/2024',
    status: 'completed',
    statusColor: 'text-green-600 bg-green-50',
    icon: CheckCircle,
    iconColor: 'text-green-500',
  },
];

export default function AuditTracking() {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h4 className="text-base font-semibold text-gray-900">Recent Audit Trail</h4>
      <p className="text-sm text-gray-500 mb-4">Latest compliance actions</p>
      <div className="space-y-4">
        {auditItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={index} className="flex items-center justify-between py-2">
              <div className="flex items-center space-x-3">
                <Icon className={`w-5 h-5 ${item.iconColor}`} />
                <div>
                  <p className="text-sm font-medium text-gray-900">{item.title}</p>
                  <p className="text-xs text-gray-500">{item.person} · {item.date}</p>
                </div>
              </div>
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${item.statusColor}`}>
                {item.status}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
