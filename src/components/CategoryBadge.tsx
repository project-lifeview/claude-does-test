import { cn, getCategoryColor } from "@/lib/utils";
import type { Category } from "@/types/insight";

interface CategoryBadgeProps {
  category: Category;
}

export function CategoryBadge({ category }: CategoryBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        getCategoryColor(category)
      )}
    >
      {category}
    </span>
  );
}
