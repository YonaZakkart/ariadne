/** UI-only delivery of newly persisted awards. Historical hydration stays silent. */
const listeners = new Set<(ids: string[]) => void>();
export function subscribeAchievementAwards(listener: (ids: string[]) => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
export function announceAchievementAwards(ids: string[]) {
  if (ids.length) for (const listener of listeners) listener(ids);
}
