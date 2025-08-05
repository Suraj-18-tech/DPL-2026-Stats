import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { materials } from "@/lib/data";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";

export function StockLevels() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Current Stock Levels</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Material</TableHead>
              <TableHead className="text-right">Stock</TableHead>
              <TableHead className="w-[150px]">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {materials.slice(0, 6).map((material) => {
              const stockPercentage = (material.stock / (material.threshold * 2)) * 100;
              const isLow = material.stock < material.threshold;
              return (
                <TableRow key={material.id}>
                  <TableCell className="font-medium">{material.name}</TableCell>
                  <TableCell className="text-right">
                    {material.stock} {material.unit}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                       <Progress value={stockPercentage} className="h-2" indicatorClassName={isLow ? "bg-destructive" : "bg-primary"}/>
                       <Badge variant={isLow ? "destructive" : "secondary"}>
                        {isLow ? "Low" : "OK"}
                      </Badge>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
