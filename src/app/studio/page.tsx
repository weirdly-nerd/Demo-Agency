import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import DashboardAnalytics from "@/components/blocks/dashboard-analytics/page";

export default function StudioPage() {
  return (
    <div className="flex w-full flex-col gap-6 overflow-x-auto">
      <Alert>
        <AlertTitle>Static UI Preview — Sample Data</AlertTitle>
        <AlertDescription>
          This internal studio route is deployed as a static demo without authentication or a live
          backend. All charts and metrics shown below are placeholder sample figures from the
          Looseleaf UI library.
        </AlertDescription>
      </Alert>
      <DashboardAnalytics />
    </div>
  );
}
