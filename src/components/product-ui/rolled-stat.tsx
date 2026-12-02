import { useRolledNumber } from "@/hooks/use-rolled-number";

export function RolledStat({
  value,
  className = "",
}: {
  value: number;
  className?: string;
}) {
  const rolled = useRolledNumber(value);
  return (
    <span className={`tabular-nums ${className}`}>{rolled}</span>
  );
}
