import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import type { Insight } from "@/types/insight";
import { formatDate } from "@/lib/utils";
import { CategoryBadge } from "./CategoryBadge";
import { ScoreBadge } from "./ScoreBadge";

interface InsightModalProps {
  insight: Insight;
  onClose: () => void;
}

export function InsightModal({ insight, onClose }: InsightModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    closeRef.current?.focus();

    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={insight.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={(e) => {
        if (e.target === overlayRef.current) onClose();
      }}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      {/* Modal */}
      <div className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-card shadow-2xl">
        {/* Close button */}
        <button
          ref={closeRef}
          onClick={onClose}
          className="absolute top-4 right-4 z-20 rounded-full bg-black/40 p-1.5 text-white transition-colors hover:bg-black/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          aria-label="Close detail view"
        >
          <X size={18} />
        </button>

        {/* Image */}
        <div className="relative aspect-[16/9] overflow-hidden rounded-t-2xl bg-muted">
          {!imgError ? (
            <img
              src={insight.imageUrl}
              alt=""
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center text-muted-foreground">
              No image available
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div className="flex flex-wrap items-center gap-3">
            <CategoryBadge category={insight.category} />
            <ScoreBadge score={insight.score} />
          </div>

          <h2 className="text-2xl font-bold leading-tight text-card-foreground">
            {insight.title}
          </h2>

          <p className="text-base italic text-muted-foreground">
            {insight.tagline}
          </p>

          <p className="text-base leading-relaxed text-card-foreground/90">
            {insight.body}
          </p>

          <div className="flex items-center justify-between pt-4 border-t border-border text-sm text-muted-foreground">
            <span>
              Source: <span className="font-semibold">{insight.source}</span>
            </span>
            <time dateTime={insight.createdAt}>
              {formatDate(insight.createdAt)}
            </time>
          </div>
        </div>
      </div>
    </div>
  );
}
