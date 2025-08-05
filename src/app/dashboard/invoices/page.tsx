import { DashboardHeader } from "@/components/dashboard/Header";
import { InvoicesTable } from "@/components/dashboard/InvoicesTable";

export default function InvoicesPage() {
  return (
    <div className="container mx-auto py-2">
      <DashboardHeader title="Invoices" />
      <InvoicesTable />
    </div>
  );
}
