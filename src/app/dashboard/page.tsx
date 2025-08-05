import { DashboardHeader } from "@/components/dashboard/Header";
import { RecentTransactions } from "@/components/dashboard/RecentTransactions";
import { StatCards } from "@/components/dashboard/StatCards";
import { StockLevels } from "@/components/dashboard/StockLevels";

export default function DashboardPage() {
  return (
    <div className="container mx-auto py-2">
      <DashboardHeader title="Dashboard" />
      <div className="space-y-6">
        <StatCards />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <StockLevels />
          </div>
          <div className="lg:col-span-1">
            <RecentTransactions />
          </div>
        </div>
      </div>
    </div>
  );
}
