'use client';

import React from 'react';

const advisors = [
  {
    initials: 'MC',
    name: 'Michael Chen',
    role: 'Senior Financial Advisor',
    clients: 78,
    aum: '$124.2M',
    performance: 15.2,
    satisfaction: '4.8/5',
  },
  {
    initials: 'SW',
    name: 'Sarah Williams',
    role: 'Senior Financial Advisor',
    clients: 65,
    aum: '$98.7M',
    performance: 12.8,
    satisfaction: '4.9/5',
  },
  {
    initials: 'DR',
    name: 'David Rodriguez',
    role: 'Financial Advisor',
    clients: 52,
    aum: '$87.3M',
    performance: 11.4,
    satisfaction: '4.7/5',
  },
  {
    initials: 'EJ',
    name: 'Emily Johnson',
    role: 'Financial Advisor',
    clients: 48,
    aum: '$76.8M',
    performance: 10.9,
    satisfaction: '4.6/5',
  },
  {
    initials: 'JT',
    name: 'James Thompson',
    role: 'Junior Financial Advisor',
    clients: 42,
    aum: '$65.4M',
    performance: 9.8,
    satisfaction: '4.5/5',
  },
];

export default function TopAdvisors() {
  return (
    <div>
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performing Advisors</h3>
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
          <h4 className="text-base font-semibold text-gray-900">Performance Rankings</h4>
          <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
            View All Advisors →
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Advisor</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Clients</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">AUM</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Performance</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Satisfaction</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {advisors.map((advisor) => (
                <tr key={advisor.initials} className="hover:bg-gray-50 cursor-pointer">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-sm font-medium">
                        {advisor.initials}
                      </div>
                      <div className="ml-4">
                        <div className="text-sm font-medium text-gray-900">{advisor.name}</div>
                        <div className="text-sm text-gray-500">{advisor.role}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{advisor.clients}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{advisor.aum}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-green-600">+{advisor.performance}%</span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{advisor.satisfaction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
