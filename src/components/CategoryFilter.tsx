import { cn, getCategoryColor } from "@/lib/utils";
import { CATEGORIES, type Category } from "@/types/insight";

interface CategoryFilterProps {
  selected: Set<Category>;
  onToggle: (category: Category) => void;
  onClear: () => void;
}

export function CategoryFilter({
  selected,
  onToggle,
  onClear,
}: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
      <button
        onClick={onClear}
        className={cn(
          "rounded-full px-3 py-1.5 text-sm font-medium transition-all border",
          selected.size === 0
            ? "bg-foreground text-background border-foreground"
            : "bg-card text-muted-foreground border-border hover:border-foreground/30"
        )}
      >
        All
      </button>
      {CATEGORIES.map((category) => {
        const isActive = selected.has(category);
        return (
          <button
            key={category}
            onClick={() => onToggle(category)}
            aria-pressed={isActive}
            className={cn(
              "rounded-full px-3 py-1.5 text-sm font-medium transition-all border",
              isActive
                ? getCategoryColor(category) + " border-transparent ring-2 ring-foreground/20"
                : "bg-card text-muted-foreground border-border hover:border-foreground/30"
            )}
          >
            {category}
          </button>
        );
      })}
    </div>
  );
}
