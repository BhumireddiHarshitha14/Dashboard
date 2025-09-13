import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Dashboard, Widget, WidgetFormData, AddWidgetModalState, DashboardStore } from '@/types/dashboard';
import initialData from '@/data/initial-dashboard.json';

const initialModalState: AddWidgetModalState = {
  isOpen: false,
  selectedCategoryId: null,
  selectedWidgetIds: [],
  searchTerm: '',
  activeTab: 'available'
};

export const useDashboardStore = create<DashboardStore>()(
  persist(
    (set, get) => ({
      dashboard: initialData.dashboard as Dashboard,
      availableWidgets: initialData.availableWidgets as Widget[],
      modalState: initialModalState,
      timeFilter: '2',

      addWidgetToCategory: (categoryId: string, widgetId: string) => {
        const { dashboard, availableWidgets } = get();
        const widget = availableWidgets.find(w => w.id === widgetId);
        
        if (!widget) return;

        const updatedDashboard = {
          ...dashboard,
          categories: dashboard.categories.map(category => {
            if (category.id === categoryId) {
              const widgetExists = category.widgets.find(w => w.id === widgetId);
              if (!widgetExists) {
                return {
                  ...category,
                  widgets: [...category.widgets, { ...widget }]
                };
              }
            }
            return category;
          })
        };

        set({ dashboard: updatedDashboard });
      },

      removeWidgetFromCategory: (categoryId: string, widgetId: string) => {
        const { dashboard } = get();
        
        const updatedDashboard = {
          ...dashboard,
          categories: dashboard.categories.map(category => {
            if (category.id === categoryId) {
              return {
                ...category,
                widgets: category.widgets.filter(widget => widget.id !== widgetId)
              };
            }
            return category;
          })
        };

        set({ dashboard: updatedDashboard });
      },

      createCustomWidget: (categoryId: string, widgetData: WidgetFormData) => {
        const { dashboard, availableWidgets } = get();
        
        const newWidget: Widget = {
          id: `custom-${Date.now()}`,
          name: widgetData.name,
          text: widgetData.text,
          type: widgetData.type
        };

        const updatedDashboard = {
          ...dashboard,
          categories: dashboard.categories.map(category => {
            if (category.id === categoryId) {
              return {
                ...category,
                widgets: [...category.widgets, newWidget]
              };
            }
            return category;
          })
        };

        const updatedAvailableWidgets = [...availableWidgets, newWidget];

        set({ 
          dashboard: updatedDashboard,
          availableWidgets: updatedAvailableWidgets
        });
      },

      setModalState: (updates: Partial<AddWidgetModalState>) => {
        const { modalState } = get();
        set({
          modalState: { ...modalState, ...updates }
        });
      },

      openAddWidgetModal: (categoryId: string) => {
        const { dashboard } = get();
        const category = dashboard.categories.find(c => c.id === categoryId);
        const selectedWidgetIds = category ? category.widgets.map(w => w.id) : [];

        set({
          modalState: {
            isOpen: true,
            selectedCategoryId: categoryId,
            selectedWidgetIds,
            searchTerm: '',
            activeTab: 'available'
          }
        });
      },

      closeAddWidgetModal: () => {
        set({
          modalState: initialModalState
        });
      },

      searchWidgets: (term: string) => {
        const { availableWidgets } = get();
        if (!term.trim()) return availableWidgets;
        
        return availableWidgets.filter(widget =>
          widget.name.toLowerCase().includes(term.toLowerCase()) ||
          widget.text.toLowerCase().includes(term.toLowerCase())
        );
      },

      getAvailableWidgetsForCategory: (categoryId: string) => {
        const { dashboard, availableWidgets } = get();
        const category = dashboard.categories.find(c => c.id === categoryId);
        
        if (!category) return availableWidgets;
        
        const categoryWidgetIds = category.widgets.map(w => w.id);
        return availableWidgets.filter(widget => !categoryWidgetIds.includes(widget.id));
      },

      setTimeFilter: (filter: string) => {
        set({ timeFilter: filter });
      }
    }),
    {
      name: 'dashboard-storage-v2',
      partialize: (state) => ({
        dashboard: state.dashboard,
        availableWidgets: state.availableWidgets,
        timeFilter: state.timeFilter
      })
    }
  )
);