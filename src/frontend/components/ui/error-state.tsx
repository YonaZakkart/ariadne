import { AlertTriangle } from "lucide-react";

import { Button } from "@/frontend/components/ui/button";
import { Card } from "@/frontend/components/ui/card";

export function ErrorState({
  description,
  onRetry,
  retryLabel,
  title,
}: {
  description: string;
  onRetry?: () => void;
  retryLabel: string;
  title: string;
}) {
  return (
    <Card
      role="alert"
      className="flex flex-col items-start gap-3 border-error/35 bg-error-container p-5 text-on-error-container"
    >
      <div className="flex items-center gap-2 font-label text-label-lg">
        <AlertTriangle className="size-5" aria-hidden="true" />
        <h2>{title}</h2>
      </div>
      <p className="font-body text-body-md">{description}</p>
      {onRetry ? (
        <Button variant="secondary" onClick={onRetry}>
          {retryLabel}
        </Button>
      ) : null}
    </Card>
  );
}
