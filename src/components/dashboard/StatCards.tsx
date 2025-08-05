import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { materials, invoices } from "@/lib/data";
import { Package, AlertTriangle, FileText, CheckCircle } from "lucide-react";

export function StatCards() {
  const totalMaterials = materials.length;
  const lowOnStock = materials.filter(m => m.stock < m.threshold).length;
  const pendingInvoices = invoices.filter(i => i.status === 'Pending' || i.status === 'Overdue').length;
  const paidInvoices = invoices.filter(i => i.status === 'Paid').length;
  
  const stats = [
    {
      title: "Total Materials",
      value: totalMaterials,
      icon: <Package className="h-6 w-6 text-muted-foreground" />,
    },
    {
      title: "Low on Stock",
      value: lowOnStock,
      icon: <AlertTriangle className="h-6 w-6 text-destructive" />,
      colorClass: "text-destructive"
    },
    {
      title: "Pending Invoices",
      value: pendingInvoices,
      icon: <FileText className="h-6 w-6 text-muted-foreground" />,
    },
    {
      title: "Paid Invoices",
      value: paidInvoices,
      icon: <CheckCircle className="h-6 w-6 text-green-500" />,
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title} className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            {stat.icon}
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold ${stat.colorClass || ''}`}>
              {stat.value}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
