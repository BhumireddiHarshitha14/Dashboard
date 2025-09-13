'use client';

import { DashboardLayout } from '@/components/dashboard/DashboardLayout';
import { AddWidgetModal } from '@/components/dashboard/AddWidgetModal';

export default function Home() {
  return (
    <>
      <DashboardLayout />
      <AddWidgetModal />
    </>
  );
}
