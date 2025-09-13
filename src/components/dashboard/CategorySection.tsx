import { Category } from '@/types/dashboard';
import { Widget } from './Widget';
import { AddWidgetButton } from './AddWidgetButton';

interface CategorySectionProps {
  category: Category;
}

export function CategorySection({ category }: CategorySectionProps) {
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-gray-800">
          {category.name}
        </h2>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {category.widgets.map((widget) => (
          <Widget 
            key={widget.id}
            widget={widget} 
            categoryId={category.id} 
          />
        ))}
        <AddWidgetButton categoryId={category.id} />
      </div>
    </div>
  );
}