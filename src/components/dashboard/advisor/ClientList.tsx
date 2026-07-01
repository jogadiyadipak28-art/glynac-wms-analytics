'use client';

import React from 'react';
import { TrendingUp } from 'lucide-react';

const clients = [
  {
    name: 'Robert Chen',
    aum: '$12.5M',
    returnPct: 12.4,
    status: 'Active',
    statusColor: 'bg-green-100 text-green-800',
    lastContact: '3/15/2024',
  },
  {
    name: 'Sarah Johnson',
    aum: '$8.9M',
    returnPct: 9.2,
    status: 'Active',
    statusColor: 'bg-green-100 text-green-800',
    lastContact: '3/14/2024',
  },
  {
    name: 'Michael Wong',
    aum: '$15.6M',
    returnPct: 15.6,
    status: 'High Value',
    statusColor: 'bg-yellow-100 text-yellow-800',
    lastContact: '3/13/2024',
  },
  {
    name: 'Emily Davis',
    aum: '$5.2M',
    returnPct: 7.8,
    status: 'At Risk',
    statusColor: 'bg-red-100 text-red-800',
    lastContact: '2/10/2024',
  },
  {
    name: 'David Miller',
    aum: '$18.4M',
    returnPct: 10.2,
    status: 'Active',
    statusColor: 'bg-green-100 text-green-800',
    lastContact: '3/12/2024',
  },
];

export default function ClientList() {
  return (
    <div className="bg-white rounded-lg shadow">
      <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
        <div>
          <h4 className="text-base font-semibold text-gray-900">Top Clients</h4>
          <p className="text-sm text-gray-500">Highest AUM clients and their performance</p>
        </div>
        <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
          View All &gt;
        </button>
      </div>
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Client Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">AUM</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Return</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Contact</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {clients.map((client) => (
              <tr key={client.name} className="hover:bg-gray-50 cursor-pointer">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{client.name}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{client.aum}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <TrendingUp className="w-4 h-4 text-green-600 mr-1" />
                    <span className="text-sm font-medium text-green-600">{client.returnPct}%</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${client.statusColor}`}>
                    {client.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{client.lastContact}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
