'use client';

import React from 'react';
import { AlertTriangle, CheckCircle, Info } from 'lucide-react';

const riskCategories = [
  {
    name: 'Regulatory',
    level: 'Low Risk',
    levelColor: 'text-green-600 bg-green-50',
    score: '92%',
    icon: Info,
    iconColor: 'text-green-500',
  },
  {
    name: 'Operational',
    level: 'Medium Risk',
    levelColor: 'text-yellow-600 bg-yellow-50',
    score: '78%',
    icon: AlertTriangle,
    iconColor: 'text-yellow-500',
  },
  {
    name: 'Market',
    level: 'Low Risk',
    levelColor: 'text-green-600 bg-green-50',
    score: '88%',
    icon: Info,
    iconColor: 'text-blue-500',
  },
  {
    name: 'Cybersecurity',
    level: 'Medium Risk',
    levelColor: 'text-yellow-600 bg-yellow-50',
    score: '82%',
    icon: Info,
    iconColor: 'text-yellow-500',
  },
  {
    name: 'Liquidity',
    level: 'Low Risk',
    levelColor: 'text-green-600 bg-green-50',
    score: '95%',
    icon: CheckCircle,
    iconColor: 'text-green-500',
  },
];

export default function RiskAssessment() {
  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h4 className="text-base font-semibold text-gray-900">Risk Assessment</h4>
      <p className="text-sm text-gray-500 mb-4">Risk levels by category</p>
      <div className="space-y-4">
        {riskCategories.map((category) => {
          const Icon = category.icon;
          return (
            <div key={category.name} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
              <div className="flex items-center space-x-3">
                <Icon className={`w-5 h-5 ${category.iconColor}`} />
                <div>
                  <p className="text-sm font-medium text-gray-900">{category.name}</p>
                  <div className="flex items-center space-x-2">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${category.levelColor}`}>
                      {category.level}
                    </span>
                    <span className="text-xs text-gray-500">Score: {category.score}</span>
                  </div>
                </div>
              </div>
              <button className="text-sm text-blue-600 hover:text-blue-800 font-medium">
                View Details
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
