import { useState } from "react";
import { Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { CategorySection } from "./CategorySection";
import { useDashboardStore } from "@/store/dashboard-store";

export function DashboardLayout() {
  const [globalSearchTerm, setGlobalSearchTerm] = useState("");

  const { dashboard, openAddWidgetModal, timeFilter, setTimeFilter } =
    useDashboardStore();

  const handleAddWidget = () => {
    if (dashboard.categories.length > 0) {
      openAddWidgetModal(dashboard.categories[0].id);
    }
  };

  const filteredCategories = dashboard.categories
    .map((category) => {
      if (!globalSearchTerm.trim()) return category;

      const filteredWidgets = category.widgets.filter(
        (widget) =>
          widget.name.toLowerCase().includes(globalSearchTerm.toLowerCase()) ||
          widget.text.toLowerCase().includes(globalSearchTerm.toLowerCase())
      );

      return {
        ...category,
        widgets: filteredWidgets,
      };
    })
    .filter(
      (category) => category.widgets.length > 0 || !globalSearchTerm.trim()
    );

  return (
    <div className="min-h-screen bg-[#f0f5f5]">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-8">
              <h1 className="text-base font-semibold text-gray-900">
                CNAPP Dashboard
              </h1>
            </div>

            <div className="flex items-center gap-4">
              <div className="relative w-80">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  type="text"
                  placeholder="Search anything..."
                  value={globalSearchTerm}
                  onChange={(e) => setGlobalSearchTerm(e.target.value)}
                  className="pl-10 h-9 text-sm"
                />
              </div>

              <Button
                onClick={handleAddWidget}
                variant="outline"
                size="sm"
                className="text-sm h-9"
              >
                Add Widget <Plus className="h-4 w-4 ml-1" />
              </Button>

              <div className="flex items-center gap-3">
                <button className="p-1.5 hover:bg-gray-100 rounded">
                  <svg
                    className="w-5 h-5 text-gray-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                    />
                  </svg>
                </button>

                <button className="p-1.5 hover:bg-gray-100 rounded">
                  <svg
                    className="w-5 h-5 text-gray-500"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                    />
                  </svg>
                </button>

                <Select value={timeFilter} onValueChange={setTimeFilter}>
                  <SelectTrigger className="w-32 h-9 text-sm border-gray-300">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Last 1 day</SelectItem>
                    <SelectItem value="2">Last 2 days</SelectItem>
                    <SelectItem value="7">Last 7 days</SelectItem>
                    <SelectItem value="30">Last 30 days</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="max-w-[1400px] mx-auto space-y-8">
          {filteredCategories.map((category) => (
            <CategorySection key={category.id} category={category} />
          ))}

          {globalSearchTerm.trim() && filteredCategories.length === 0 && (
            <div className="bg-white rounded-lg border p-8">
              <div className="text-center">
                <Search className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  No widgets found
                </h3>
                <p className="text-gray-500 mb-4">
                  No widgets match your search criteria.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setGlobalSearchTerm("")}
                >
                  Clear search
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
