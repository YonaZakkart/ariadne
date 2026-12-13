import {
  CheckCircle2,
  Circle,
  Lock,
  type LucideIcon,
  Play,
  RotateCcw,
} from "lucide-react";

import { cn } from "@/lib/utils";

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
