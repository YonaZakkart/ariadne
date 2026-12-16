import { Inbox } from "lucide-react";

import { Button } from "@/frontend/components/ui/button";
import { Card } from "@/frontend/components/ui/card";

export function EmptyState({
  action,
  description,
  title,
}: {
  action?: { label: string; onClick: () => void };
  description: string;
  title: string;
}) {
  return (
    <Card className="flex flex-col items-center gap-3 p-8 text-center">
      <div
        className="flex size-12 items-center justify-center rounded-full bg-primary-container text-on-primary-container"
        aria-hidden="true"
      >
        <Inbox className="size-5" />
      </div>
      <h2 className="font-display text-xl font-semibold text-on-surface">
        {title}
      </h2>
      <p className="max-w-md font-body text-body-md text-on-surface-variant">
        {description}
      </p>
      {action ? (
        <Button onClick={action.onClick} className="mt-2">
          {action.label}
        </Button>
      ) : null}
    </Card>
  );
}
