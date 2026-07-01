'use client';

import { DashboardLayout } from '@/components/layout';
import FirmOverview from '@/components/dashboard/executive/FirmOverview';
import OperationalMetrics from '@/components/dashboard/executive/OperationalMetrics';
import PerformanceAnalytics from '@/components/dashboard/executive/PerformanceAnalytics';
import TopAdvisors from '@/components/dashboard/executive/TopAdvisors';
import MonthlyGrowth from '@/components/dashboard/executive/MonthlyGrowth';

export default function ExecutivePage() {
  return (
    <DashboardLayout
      currentPath="/dashboard/executive"
      dashboardTitle="Executive Dashboard"
      userName="Sarah Johnson - Senior Financial Advisor"
      userInitials="SJ"
    >
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Executive Dashboard</h2>
          <p className="text-gray-600">Overview of firm performance, client relationships, and operational metrics</p>
        </div>
        <FirmOverview />
        <OperationalMetrics />
        <div className="space-y-8">
          <PerformanceAnalytics />
          <TopAdvisors />
          <MonthlyGrowth />
        </div>
      </div>
    </DashboardLayout>
  );
}
