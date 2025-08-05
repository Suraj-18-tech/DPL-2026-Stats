import type { ReactNode } from "react";
import { Button } from "../ui/button";

type DashboardHeaderProps = {
  title: string;
  action?: {
    label: string;
    onClick: () => void;
    icon?: ReactNode;
  };
};

export function DashboardHeader({ title, action }: DashboardHeaderProps) {
  return (
    <div className="mb-6 flex items-center justify-between">
      <h1 className="text-3xl font-bold font-headline text-foreground">
        {title}
      </h1>
      {action && (
        <Button onClick={action.onClick}>
          {action.icon}
          {action.label}
        </Button>
      )}
    </div>
  );
}
