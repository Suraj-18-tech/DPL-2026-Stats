import { DashboardHeader } from "@/components/dashboard/Header";
import { RestockSuggestions } from "@/components/dashboard/RestockSuggestions";

export default function RestockPage() {
  return (
    <div className="container mx-auto py-2">
      <DashboardHeader title="Intelligent Restock" />
      <RestockSuggestions />
    </div>
  );
}
