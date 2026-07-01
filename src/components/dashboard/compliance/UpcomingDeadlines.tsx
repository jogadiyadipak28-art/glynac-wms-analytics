'use client';

import React from 'react';

const deadlines = [
  {
    title: 'SEC Form ADV',
    dueDate: '3/30/2024',
    priority: 'high',
    priorityColor: 'text-red-600 bg-red-50',
    status: 'in-progress',
    statusColor: 'text-blue-600 bg-blue-50',
  },
  {
    title: 'Quarterly Reporting',
    dueDate: '4/15/2024',
    priority: 'medium',
    priorityColor: 'text-yellow-600 bg-yellow-50',
    status: 'not-started',
    statusColor: 'text-gray-600 bg-gray-100',
  },
  {
    title: 'Client Suitability Review',
    dueDate: '3/25/2024',
    priority: 'high',
    priorityColor: 'text-red-600 bg-red-50',
    status: 'in-progress',
    statusColor: 'text-blue-600 bg-blue-50',
  },
  {
    title: 'Annual Compliance Training',
    dueDate: '4/30/2024',
    priority: 'low',
    priorityColor: 'text-green-600 bg-green-50',
    status: 'not-started',
    statusColor: 'text-gray-600 bg-gray-100',
  },
];

export default function UpcomingDeadlines() {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h4 className="text-base font-semibold text-gray-900">Upcoming Deadlines</h4>
      <p className="text-sm text-gray-500 mb-4">Regulatory and compliance due dates</p>
      <div className="space-y-4">
        {deadlines.map((deadline, index) => (
          <div key={index} className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm font-medium text-gray-900">{deadline.title}</p>
              <p className="text-xs text-gray-500">Due: {deadline.dueDate}</p>
            </div>
            <div className="flex items-center space-x-2">
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${deadline.priorityColor}`}>
                {deadline.priority}
              </span>
              <span className={`text-xs font-medium px-2 py-1 rounded-full ${deadline.statusColor}`}>
                {deadline.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
