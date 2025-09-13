'use client';

import { ChartWidget } from '@/components/ui/ChartWidget';

interface CloudAccountWidgetProps {
  onRemove: () => void;
}

export function CloudAccountWidget({ onRemove }: CloudAccountWidgetProps) {
  const data = [
    { name: 'Connected', value: 2, color: '#5470FF' },
    { name: 'Not Connected', value: 2, color: '#E0E0E0' },
  ];

  return (
    <ChartWidget
      title="Cloud Accounts"
      onRemove={onRemove}
      type="donut"
      data={data}
      centerValue="2"
      showLegend={true}
    />
  );
}