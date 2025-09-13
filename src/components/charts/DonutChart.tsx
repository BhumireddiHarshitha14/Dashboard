'use client';

import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

interface DonutChartProps {
  data: Array<{
    name: string;
    value: number;
    color: string;
  }>;
  centerValue?: number | string;
  centerLabel?: string;
  height?: number;
  showLegend?: boolean;
}


export function DonutChart({ 
  data, 
  centerValue, 
  height = 140,
  showLegend = true 
}: DonutChartProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  const chartSize = height * 0.7;
  const innerRadius = chartSize * 0.35;
  const outerRadius = chartSize * 0.5;

  return (
    <div className="flex items-center justify-between w-full">
      <div className="relative">
        <ResponsiveContainer width={chartSize} height={chartSize}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={innerRadius}
              outerRadius={outerRadius}
              startAngle={90}
              endAngle={450}
              dataKey="value"
              strokeWidth={0}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        
        {centerValue && (
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-lg font-semibold text-gray-900">{centerValue}</span>
          </div>
        )}
      </div>
      
      {showLegend && (
        <div className="space-y-1 text-[10px]">
          {data.map((entry) => {
            const percentage = total > 0 ? ((entry.value / total) * 100).toFixed(0) : 0;
            return (
              <div key={entry.name} className="flex items-center gap-1.5">
                <div 
                  className="w-2 h-2 rounded-sm flex-shrink-0"
                  style={{ backgroundColor: entry.color }}
                />
                <span className="text-gray-700 whitespace-nowrap">
                  {entry.name} ({percentage}%)
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}