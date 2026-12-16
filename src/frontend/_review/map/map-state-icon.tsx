import {
  CheckCircle2,
  Circle,
  Lock,
  type LucideIcon,
  Play,
  RotateCcw,
} from "lucide-react";

import type { UiCopy } from "@/frontend/shared/lib/ui-copy";
import { cn } from "@/frontend/shared/lib/utils";

export type MapState =
  | "locked"
  | "available"
  | "in-progress"
  | "review"
  | "mastered";

export const MAP_STATE_LABELS: Record<MapState, string> = {
  locked: "Bloqueada",
  available: "Disponible",
  "in-progress": "En progreso",
  review: "Repaso sugerido",
  mastered: "Dominada",
};

const MAP_STATE_ICONS: Record<MapState, LucideIcon> = {
  locked: Lock,
  available: Circle,
  "in-progress": Play,
  review: RotateCcw,
  mastered: CheckCircle2,
};

export function mapStateLabel(copy: UiCopy, state: MapState): string {
  switch (state) {
    case "locked":
      return copy.map.states.locked;
    case "available":
      return copy.map.states.available;
    case "in-progress":
      return copy.map.states.inProgress;
    case "review":
      return copy.map.states.review;
    case "mastered":
      return copy.map.states.mastered;
  }
}

export function MapStateIcon({
  state,
  className,
}: {
  state: MapState;
  className?: string;
}) {
  const Icon = MAP_STATE_ICONS[state];
  return <Icon className={cn("size-[18px]", className)} aria-hidden="true" />;
}
