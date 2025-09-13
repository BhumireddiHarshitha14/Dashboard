'use client';

interface BarItem {
  name: string;
  value: number;
  color: string;
}

interface SimpleBarProps {
  data: BarItem[];
  total: number;
  height?: string;
  showLabels?: boolean;
}

export function SimpleBar({ 
  data, 
  total, 
  height = "h-3", 
  showLabels = true 
}: SimpleBarProps) {
  return (
    <div className="space-y-3">
      <div className={`w-full ${height} bg-gray-200 rounded-full overflow-hidden flex`}>
        {data.map((item, index) => {
          const percentage = (item.value / total) * 100;
          return (
            <div
              key={index}
              className="transition-all duration-300 hover:opacity-80"
              style={{
                width: `${percentage}%`,
                backgroundColor: item.color,
              }}
              title={`${item.name}: ${item.value}`}
            />
          );
        })}
      </div>
      
      {showLabels && (
        <div className="flex flex-wrap gap-4 text-xs">
          {data.map((item, index) => (
            <div key={index} className="flex items-center space-x-2">
              <div 
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              <span className="text-gray-700">
                <span className="font-medium">{item.name}</span> ({item.value})
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}