import { Plus } from 'lucide-react';
import { useDashboardStore } from '@/store/dashboard-store';

interface AddWidgetButtonProps {
  categoryId: string;
}

export function AddWidgetButton({ categoryId }: AddWidgetButtonProps) {
  const openAddWidgetModal = useDashboardStore(state => state.openAddWidgetModal);

  const handleClick = () => {
    openAddWidgetModal(categoryId);
  };

  return (
    <div 
      className="group relative bg-white border border-gray-200 rounded-lg p-4 h-[240px] cursor-pointer hover:shadow-md hover:border-blue-300 transition-all duration-200 flex items-center justify-center"
      onClick={handleClick}
    >
      <div className="flex flex-col items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-blue-50 border-2 border-dashed border-blue-200 flex items-center justify-center group-hover:bg-blue-100 group-hover:border-blue-300 transition-colors">
          <Plus className="h-6 w-6 text-blue-400 group-hover:text-blue-500" />
        </div>
        <div className="text-center">
          <div className="text-sm font-medium text-gray-700 group-hover:text-blue-600 transition-colors">
            Add Widget
          </div>
          <div className="text-xs text-gray-500 mt-1">
            Click to add a new widget
          </div>
        </div>
      </div>
    </div>
  );
}