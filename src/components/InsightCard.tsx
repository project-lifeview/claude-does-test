import { useState } from "react";
import type { Insight } from "@/types/insight";
import { formatDate } from "@/lib/utils";
import { CategoryBadge } from "./CategoryBadge";
import { ScoreBadge } from "./ScoreBadge";

interface InsightCardProps {
  insight: Insight;
  onClick: () => void;
}

export function InsightCard({ insight, onClick }: InsightCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      className="group cursor-pointer rounded-xl border border-border bg-card shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary overflow-hidden flex flex-col"
    >
      {/* Image */}
      <div className="relative aspect-[16/9] overflow-hidden bg-muted">
        {!imgError ? (
          <img
            src={insight.imageUrl}
            alt=""
            loading="lazy"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground text-sm">
            No image available
          </div>
        )}
        <div className="absolute top-3 right-3">
          <ScoreBadge score={insight.score} />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-center gap-2">
          <CategoryBadge category={insight.category} />
        </div>

        <h3 className="text-base font-semibold leading-snug text-card-foreground line-clamp-2 group-hover:text-primary transition-colors">
          {insight.title}
        </h3>

        <p className="text-sm text-muted-foreground line-clamp-2">
          {insight.tagline}
        </p>

        <div className="mt-auto flex items-center justify-between pt-3 border-t border-border text-xs text-muted-foreground">
          <span className="font-medium">{insight.source}</span>
          <time dateTime={insight.createdAt}>
            {formatDate(insight.createdAt)}
          </time>
        </div>
      </div>
    </article>
  );
}
