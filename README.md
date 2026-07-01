# Glynac WMS Analytics Dashboard

A modern, responsive Wealth Management System (WMS) analytics dashboard built with Next.js 15, React, Tailwind CSS, and Recharts.

## Overview

This project implements a comprehensive analytics interface for wealth management professionals, featuring four specialized dashboards:

*   **Executive Dashboard**: High-level overview of firm performance, client relationships, and operational metrics. Includes AUM growth trends and top advisor performance comparisons.
*   **Advisor Dashboard**: Dedicated view for individual advisors to track portfolio performance, asset allocation, and client lists with status indicators.
*   **Operations Dashboard**: Monitoring tools for process efficiency, onboarding pipelines, and system integration health.
*   **Compliance Dashboard**: Tracking for regulatory status, risk assessments by category, audit trails, and upcoming deadlines.

## Technology Stack

*   **Framework**: Next.js 15 (App Router)
*   **Language**: TypeScript
*   **Styling**: Tailwind CSS
*   **Icons**: Lucide React
*   **Charts**: Recharts
*   **Build Tool**: Turbopack

## Getting Started

### Prerequisites

*   Node.js (v18 or higher recommended)
*   npm

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/jogadiyadipak28-art/glynac-wms-analytics.git
    cd glynac-wms-analytics
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Run the development server:
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) with your browser to see the result. The root page automatically redirects to the Executive Dashboard.

## Visual Walkthrough

### Executive Dashboard
Provides a macro view of the firm's health, combining top-level metrics with detailed growth and performance charts.

![Executive Dashboard Top](/docs/executive_top.png)
![Executive Dashboard Charts](/docs/executive_bottom.png)

### Advisor Dashboard
Focuses on individual portfolio metrics, asset allocation breakdowns, and client management.

![Advisor Dashboard](/docs/advisor_top.png)

### Operations Dashboard
Tracks the efficiency of internal processes, onboarding pipelines, and the health of integrated systems like CRMs and custodians.

![Operations Dashboard](/docs/operations_top.png)

### Compliance Dashboard
Ensures regulatory adherence by monitoring risk levels, tracking recent audits, and highlighting upcoming compliance deadlines.

![Compliance Dashboard Top](/docs/compliance_top.png)
![Compliance Dashboard Bottom](/docs/compliance_bottom.png)
