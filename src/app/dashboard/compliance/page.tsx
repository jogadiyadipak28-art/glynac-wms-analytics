'use client';

import { DashboardLayout } from '@/components/layout';
import RegulatoryStatus from '@/components/dashboard/compliance/RegulatoryStatus';
import RiskAssessment from '@/components/dashboard/compliance/RiskAssessment';
import AuditTracking from '@/components/dashboard/compliance/AuditTracking';
import UpcomingDeadlines from '@/components/dashboard/compliance/UpcomingDeadlines';

export default function CompliancePage() {
  return (
    <DashboardLayout
      currentPath="/dashboard/compliance"
      dashboardTitle="Compliance Dashboard"
      userName="Sarah Chen - Senior Advisor"
      userInitials="SC"
    >
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Compliance &amp; Risk Management</h2>
          <p className="text-gray-600">Monitor regulatory compliance, risk assessment, and audit trails</p>
        </div>
        <RegulatoryStatus />
        <RiskAssessment />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AuditTracking />
          <UpcomingDeadlines />
        </div>
      </div>
    </DashboardLayout>
  );
}
