import { Widget as WidgetType } from "@/types/dashboard";
import { useDashboardStore } from "@/store/dashboard-store";
import { CloudAccountWidget } from "@/components/widgets/CloudAccountWidget";
import { RiskAssessmentWidget } from "@/components/widgets/RiskAssessmentWidget";
import { ImageSecurityWidget } from "@/components/widgets/ImageSecurityWidget";
import { AlertWidget } from "@/components/widgets/AlertWidget";
import { LanguagesWidget } from "@/components/widgets/LanguagesWidget";
import { ChartWidget } from "@/components/ui/ChartWidget";

interface WidgetProps {
  widget: WidgetType;
  categoryId: string;
}

export function Widget({ widget, categoryId }: WidgetProps) {
  const removeWidgetFromCategory = useDashboardStore(
    (state) => state.removeWidgetFromCategory
  );

  const handleRemove = () => {
    removeWidgetFromCategory(categoryId, widget.id);
  };

  if (widget.name === "Cloud Accounts") {
    return <CloudAccountWidget onRemove={handleRemove} />;
  }

  if (widget.name === "Cloud Account Risk Assessment") {
    return <RiskAssessmentWidget onRemove={handleRemove} />;
  }

  if (widget.name === "Image Risk Assessment") {
    return <ImageSecurityWidget onRemove={handleRemove} type="risk" />;
  }

  if (widget.name === "Image Security Issues") {
    return <ImageSecurityWidget onRemove={handleRemove} type="security" />;
  }

  if (
    widget.name === "Top 5 Namespace Specific Alerts" ||
    widget.name === "Workload Alerts"
  ) {
    return <AlertWidget title={widget.name} onRemove={handleRemove} />;
  }

  if (widget.name === "Languages") {
    return <LanguagesWidget onRemove={handleRemove} />;
  }

  return (
    <ChartWidget
      title={widget.name}
      onRemove={handleRemove}
      type="empty"
      emptyMessage="No graph data available!"
    />
  );
}
