export interface Widget {
  id: string;
  name: string;
  text: string;
  type: 'chart' | 'stats' | 'alert' | 'list' | 'donut' | 'bar';
  data?: Record<string, unknown>;
}

export interface Category {
  id: string;
  name: string;
  widgets: Widget[];
}

export interface Dashboard {
  categories: Category[];
}

export interface WidgetFormData {
  name: string;
  text: string;
  type: Widget['type'];
}

export interface AddWidgetModalState {
  isOpen: boolean;
  selectedCategoryId: string | null;
  selectedWidgetIds: string[];
  searchTerm: string;
  activeTab: 'available' | 'create';
}

export interface DashboardStore {
  dashboard: Dashboard;
  availableWidgets: Widget[];
  modalState: AddWidgetModalState;
  timeFilter: string;
  
  addWidgetToCategory: (categoryId: string, widgetId: string) => void;
  removeWidgetFromCategory: (categoryId: string, widgetId: string) => void;
  createCustomWidget: (categoryId: string, widgetData: WidgetFormData) => void;
  setModalState: (updates: Partial<AddWidgetModalState>) => void;
  openAddWidgetModal: (categoryId: string) => void;
  closeAddWidgetModal: () => void;
  searchWidgets: (term: string) => Widget[];
  getAvailableWidgetsForCategory: (categoryId: string) => Widget[];
  setTimeFilter: (filter: string) => void;
}