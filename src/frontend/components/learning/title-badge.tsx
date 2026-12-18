import { Compass, Crown, Gem, Orbit, ShieldCheck, Sprout } from "lucide-react";
import { type Language, learningTitles } from "@/shared/domain/learning";
import styles from "./title-badge.module.css";

const ranks = [
  { theme: styles.brown, Icon: Sprout, numeral: "I" },
  { theme: styles.gray, Icon: Compass, numeral: "II" },
  { theme: styles.green, Icon: ShieldCheck, numeral: "III" },
  { theme: styles.blue, Icon: Orbit, numeral: "IV" },
  { theme: styles.purple, Icon: Gem, numeral: "V" },
  { theme: styles.gold, Icon: Crown, numeral: "VI" },
];
export function titleRank(id?: string) {
  return ranks[learningTitles.findIndex((title) => title.id === id)];
}
export function TitleBadge({ id, locale }: { id?: string; locale: Language }) {
  const title = learningTitles.find((title) => title.id === id);
  const rank = titleRank(id);
  if (!title || !rank) return null;
  const { Icon } = rank;
  return (
    <span className={`${rank.theme} ${styles.badge}`}>
      <Icon aria-hidden="true" className="size-3.5 shrink-0" />
      <span>{title[locale]}</span>
    </span>
  );
}
