'use client';

import { DashboardLayout } from '@/components/layout';
import ProcessMetrics from '@/components/dashboard/operations/ProcessMetrics';
import OnboardingPipeline from '@/components/dashboard/operations/OnboardingPipeline';
import SystemHealth from '@/components/dashboard/operations/SystemHealth';

export default function OperationsPage() {
  return (
    <DashboardLayout
      currentPath="/dashboard/operations"
      dashboardTitle="Operations Dashboard"
      userName="Sarah Chen - Senior Advisor"
      userInitials="SC"
    >
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Operations Performance</h2>
          <p className="text-gray-600">Monitor process efficiency, resource allocation, and system health</p>
        </div>
        <ProcessMetrics />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <OnboardingPipeline />
          <SystemHealth subtitle="3/4 systems connected" issueCount={0} />
        </div>
        <SystemHealth 
          title="System Integration Health" 
          subtitle="24/26 systems connected" 
          issueCount={2} 
        />
      </div>
    </DashboardLayout>
  );
}
