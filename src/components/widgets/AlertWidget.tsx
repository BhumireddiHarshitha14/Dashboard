'use client';

import { ChartWidget } from '@/components/ui/ChartWidget';

interface AlertWidgetProps {
  title: string;
  onRemove: () => void;
}

export function AlertWidget({ title, onRemove }: AlertWidgetProps) {
  return (
    <ChartWidget
      title={title}
      onRemove={onRemove}
      type="empty"
      emptyMessage="No graph data available!"
    />
  );
}