'use client';

import { ChartWidget } from '@/components/ui/ChartWidget';

interface RiskAssessmentWidgetProps {
  onRemove: () => void;
}

export function RiskAssessmentWidget({ onRemove }: RiskAssessmentWidgetProps) {
  const data = [
    { name: 'Failed', value: 1689, color: '#EF4444' },
    { name: 'Warning', value: 681, color: '#F59E0B' },
    { name: 'Not Available', value: 36, color: '#9CA3AF' },
    { name: 'Passed', value: 7253, color: '#10B981' },
  ];

  return (
    <ChartWidget
      title="Cloud Account Risk Assessment"
      onRemove={onRemove}
      type="donut"
      data={data}
      centerValue="9659"
      showLegend={true}
    />
  );
}