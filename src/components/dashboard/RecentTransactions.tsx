import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { transactions } from "@/lib/data";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { Avatar, AvatarFallback } from "../ui/avatar";

export function RecentTransactions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Recent Transactions</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {transactions.map((transaction) => (
          <div key={transaction.id} className="flex items-center gap-4">
            <Avatar className="h-9 w-9">
              <AvatarFallback className={transaction.type === 'inflow' ? 'bg-green-100 dark:bg-green-900' : 'bg-red-100 dark:bg-red-900'}>
                {transaction.type === 'inflow' ? (
                  <ArrowDownLeft className="h-4 w-4 text-green-600 dark:text-green-400" />
                ) : (
                  <ArrowUpRight className="h-4 w-4 text-red-600 dark:text-red-400" />
                )}
              </AvatarFallback>
            </Avatar>
            <div className="flex-grow">
              <p className="font-medium">{transaction.materialName}</p>
              <p className="text-sm text-muted-foreground">{transaction.type === 'inflow' ? 'Purchased' : 'Used on site'}</p>
            </div>
            <div className={`font-medium text-right ${transaction.type === 'inflow' ? 'text-green-600' : 'text-red-600'}`}>
              {transaction.type === 'inflow' ? '+' : '-'} {transaction.quantity}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
