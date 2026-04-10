import { cn } from "@/lib/utils";

interface ScoreBadgeProps {
  score: number;
}

export function ScoreBadge({ score }: ScoreBadgeProps) {
  const color =
    score >= 80
      ? "bg-emerald-100 text-emerald-700 ring-emerald-200"
      : score >= 60
        ? "bg-amber-100 text-amber-700 ring-amber-200"
        : "bg-red-100 text-red-700 ring-red-200";

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ring-inset",
        color
      )}
      title={`Credibility score: ${score}/100`}
    >
      {score}
    </span>
  );
}
