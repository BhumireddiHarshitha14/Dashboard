'use client';

import { BaseWidget } from '@/components/ui/BaseWidget';
import { SimpleBar } from '@/components/charts/SimpleBar';

interface ImageSecurityWidgetProps {
  onRemove: () => void;
  type: 'risk' | 'security';
}

export function ImageSecurityWidget({ onRemove, type }: ImageSecurityWidgetProps) {
  const isRiskAssessment = type === 'risk';
  
  const data = isRiskAssessment ? {
    segments: [
      { name: 'Critical', value: 9, color: '#DC2626' },
      { name: 'High', value: 150, color: '#EA580C' },
    ],
    total: 159,
    title: 'Image Risk Assessment',
    unit: 'Total Vulnerabilities'
  } : {
    segments: [
      { name: 'Critical', value: 2, color: '#DC2626' },
      { name: 'High', value: 2, color: '#EA580C' },
    ],
    total: 4,
    title: 'Image Security Issues',
    unit: 'Total Images'
  };

  return (
    <BaseWidget title={data.title} onRemove={onRemove}>
      <div className="flex items-center justify-center h-full">
        <div className="w-full space-y-4">
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900">
              {data.total}
            </div>
            <div className="text-sm text-gray-600 mt-1">{data.unit}</div>
          </div>
          
          <SimpleBar
            data={data.segments}
            total={data.total}
            height="h-4"
            showLabels={true}
          />
        </div>
      </div>
    </BaseWidget>
  );
}