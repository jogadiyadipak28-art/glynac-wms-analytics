'use client';

import { DashboardLayout } from '@/components/layout';
import PortfolioSummary from '@/components/dashboard/advisor/PortfolioSummary';
import PortfolioGrowth from '@/components/dashboard/advisor/PortfolioGrowth';
import AssetAllocation from '@/components/dashboard/advisor/AssetAllocation';
import ClientList from '@/components/dashboard/advisor/ClientList';

export default function AdvisorPage() {
  return (
    <DashboardLayout
      currentPath="/dashboard/advisor"
      dashboardTitle="Advisor Dashboard"
      userName="Sarah Chen - Senior Advisor"
      userInitials="SC"
    >
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Advisor Performance Overview</h2>
          <p className="text-gray-600">Track portfolio performance, client relationships, and key metrics</p>
        </div>
        <PortfolioSummary />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <PortfolioGrowth />
          <AssetAllocation />
        </div>
        <ClientList />
      </div>
    </DashboardLayout>
  );
}
