import { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Search } from 'lucide-react';
import { useDashboardStore } from '@/store/dashboard-store';
import { WidgetFormData, Widget } from '@/types/dashboard';

interface CreateWidgetFormProps {
  onSubmit: (data: WidgetFormData) => void;
  formRef?: React.RefObject<HTMLFormElement | null>;
}

function CreateWidgetForm({ onSubmit, formRef }: CreateWidgetFormProps) {
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<WidgetFormData>({
    defaultValues: {
      type: 'stats'
    }
  });

  const selectedType = watch('type');

  return (
    <form ref={formRef} onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Widget Name
        </label>
        <Input
          {...register('name', { required: 'Widget name is required' })}
          placeholder="Enter widget name"
        />
        {errors.name && (
          <p className="text-sm text-red-600 mt-1">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Widget Type
        </label>
        <Select value={selectedType} onValueChange={(value) => setValue('type', value as Widget['type'])}>
          <SelectTrigger>
            <SelectValue placeholder="Select widget type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="chart">Chart</SelectItem>
            <SelectItem value="donut">Donut Chart</SelectItem>
            <SelectItem value="bar">Bar Chart</SelectItem>
            <SelectItem value="stats">Statistics</SelectItem>
            <SelectItem value="alert">Alert</SelectItem>
            <SelectItem value="list">List</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          Widget Text
        </label>
        <textarea
          {...register('text', { required: 'Widget text is required' })}
          placeholder="Enter widget description or content"
          className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        />
        {errors.text && (
          <p className="text-sm text-red-600 mt-1">{errors.text.message}</p>
        )}
      </div>
    </form>
  );
}

export function AddWidgetModal() {
  const [modalSearchTerm, setModalSearchTerm] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  
  const {
    modalState,
    closeAddWidgetModal,
    setModalState,
    addWidgetToCategory,
    createCustomWidget,
    searchWidgets
  } = useDashboardStore();

  const { isOpen, selectedCategoryId, selectedWidgetIds, activeTab } = modalState;

  const filteredWidgets = searchWidgets(modalSearchTerm);
  
  const handleClose = () => {
    setModalSearchTerm('');
    closeAddWidgetModal();
  };

  const handleWidgetToggle = (widgetId: string, checked: boolean) => {
    if (!selectedCategoryId) return;

    if (checked) {
      addWidgetToCategory(selectedCategoryId, widgetId);
      setModalState({
        selectedWidgetIds: [...selectedWidgetIds, widgetId]
      });
    } else {
      const { removeWidgetFromCategory } = useDashboardStore.getState();
      removeWidgetFromCategory(selectedCategoryId, widgetId);
      setModalState({
        selectedWidgetIds: selectedWidgetIds.filter(id => id !== widgetId)
      });
    }
  };

  const handleCreateWidget = (data: WidgetFormData) => {
    if (!selectedCategoryId) return;
    
    createCustomWidget(selectedCategoryId, data);
    handleClose();
  };

  const handleConfirm = () => {
    handleClose();
  };

  if (!isOpen || !selectedCategoryId) return null;

  return (
    <Dialog open={isOpen} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-hidden flex flex-col p-0">
        <div className="flex-shrink-0 bg-blue-600 text-white px-6 py-4">
          <DialogTitle className="text-white text-lg font-medium">Add Widget</DialogTitle>
        </div>

        <div className="flex-1 flex flex-col min-h-0 p-6">
          <div className="mb-4 flex-shrink-0">
            <p className="text-sm text-gray-600">
              Personalise your dashboard by adding the following widget
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={(value) => setModalState({ activeTab: value as 'available' | 'create' })} className="flex-1 flex flex-col">
            <TabsList className="grid w-full grid-cols-2 flex-shrink-0">
              <TabsTrigger value="available">Available Widgets</TabsTrigger>
              <TabsTrigger value="create">Create New</TabsTrigger>
            </TabsList>

            <TabsContent value="available" className="mt-4 flex-1 flex flex-col">
              <div className="space-y-4 flex-1 flex flex-col">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    type="text"
                    placeholder="Search anything..."
                    value={modalSearchTerm}
                    onChange={(e) => setModalSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <ScrollArea className="h-[300px] w-full">
                  <div className="space-y-3">
                    {filteredWidgets.map((widget) => {
                      const isSelected = selectedWidgetIds.includes(widget.id);
                      
                      return (
                        <div
                          key={widget.id}
                          className="flex items-start space-x-3 p-3 border rounded-lg hover:bg-gray-50"
                        >
                          <Checkbox
                            id={widget.id}
                            checked={isSelected}
                            onCheckedChange={(checked) => handleWidgetToggle(widget.id, checked as boolean)}
                          />
                          <div className="flex-1 min-w-0">
                            <label
                              htmlFor={widget.id}
                              className="block text-sm font-medium text-gray-900 cursor-pointer"
                            >
                              {widget.name}
                            </label>
                            <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                              {widget.text}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                    
                    {filteredWidgets.length === 0 && (
                      <div className="text-center py-8">
                        <p className="text-gray-500">No widgets found matching your search</p>
                      </div>
                    )}
                  </div>
                </ScrollArea>
              </div>
            </TabsContent>

            <TabsContent value="create" className="mt-4 flex-1">
              <CreateWidgetForm
                onSubmit={handleCreateWidget}
                formRef={formRef}
              />
            </TabsContent>
          </Tabs>
        </div>

        <div className="flex justify-end space-x-3 p-6 border-t flex-shrink-0">
          <Button variant="outline" onClick={handleClose} className="px-6">
            Cancel
          </Button>
          {activeTab === 'create' ? (
            <Button onClick={() => {
              if (formRef.current) {
                formRef.current.dispatchEvent(new Event('submit', { cancelable: true, bubbles: true }));
              }
            }} className="px-6" style={{ backgroundColor: '#2563eb', color: 'white' }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#1d4ed8'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#2563eb'}>
              Create Widget
            </Button>
          ) : (
            <Button onClick={handleConfirm} className="px-6" style={{ backgroundColor: '#2563eb', color: 'white' }} onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#1d4ed8'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#2563eb'}>
              Confirm
            </Button>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}