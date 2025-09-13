'use client';

import { BaseWidget } from './BaseWidget';
import { DonutChart } from '@/components/charts/DonutChart';
import { ProgressBar } from '@/components/charts/ProgressBar';
import { EmptyState } from './EmptyState';

interface ChartDataPoint {
  name: string;
  value: number;
  color: string;
  gradientColor?: string;
}

interface ChartWidgetProps {
  title: string;
  onRemove: () => void;
  type: 'donut' | 'progress' | 'empty';
  data?: ChartDataPoint[];
  centerValue?: number | string;
  centerLabel?: string;
  total?: number;
  showLegend?: boolean;
  emptyMessage?: string;
  className?: string;
}

export function ChartWidget({
  title,
  onRemove,
  type,
  data = [],
  centerValue,
  centerLabel,
  total,
  showLegend = true,
  emptyMessage,
  className
}: ChartWidgetProps) {
  const renderContent = () => {
    switch (type) {
      case 'donut':
        return (
          <div className="flex items-center justify-center h-full">
            <DonutChart 
              data={data}
              centerValue={centerValue}
              centerLabel={centerLabel}
              height={160}
              showLegend={showLegend}
            />
          </div>
        );
      
      case 'progress':
        return (
          <div className="flex items-center justify-center h-full">
            <ProgressBar 
              data={data}
              total={total || 0}
              title=""
              showGradient={true}
            />
          </div>
        );
      
      case 'empty':
      default:
        return <EmptyState message={emptyMessage} />;
    }
  };

  return (
    <BaseWidget 
      title={title} 
      onRemove={onRemove}
      className={className}
    >
      {renderContent()}
    </BaseWidget>
  );
}