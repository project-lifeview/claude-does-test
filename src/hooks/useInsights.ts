import { useEffect, useMemo, useState } from "react";
import { fetchInsights } from "@/data/api";
import type { Category, Insight, SortOption } from "@/types/insight";

interface UseInsightsReturn {
  insights: Insight[];
  filtered: Insight[];
  isLoading: boolean;
  error: string | null;
  search: string;
  setSearch: (s: string) => void;
  selectedCategories: Set<Category>;
  toggleCategory: (c: Category) => void;
  clearCategories: () => void;
  sort: SortOption;
  setSort: (s: SortOption) => void;
}

export function useInsights(): UseInsightsReturn {
  const [insights, setInsights] = useState<Insight[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [selectedCategories, setSelectedCategories] = useState<Set<Category>>(
    new Set()
  );
  const [sort, setSort] = useState<SortOption>("score-desc");

  useEffect(() => {
    fetchInsights()
      .then(setInsights)
      .catch((e: Error) => setError(e.message))
      .finally(() => setIsLoading(false));
  }, []);

  const toggleCategory = (category: Category) => {
    setSelectedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(category)) {
        next.delete(category);
      } else {
        next.add(category);
      }
      return next;
    });
  };

  const clearCategories = () => setSelectedCategories(new Set());

  const filtered = useMemo(() => {
    let result = [...insights];

    // Filter by search
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (i) =>
          i.title.toLowerCase().includes(q) ||
          i.tagline.toLowerCase().includes(q)
      );
    }

    // Filter by category
    if (selectedCategories.size > 0) {
      result = result.filter((i) => selectedCategories.has(i.category));
    }

    // Sort
    result.sort((a, b) => {
      switch (sort) {
        case "score-desc":
          return b.score - a.score;
        case "score-asc":
          return a.score - b.score;
        case "date-desc":
          return (
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
          );
        case "date-asc":
          return (
            new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
          );
      }
    });

    return result;
  }, [insights, search, selectedCategories, sort]);

  return {
    insights,
    filtered,
    isLoading,
    error,
    search,
    setSearch,
    selectedCategories,
    toggleCategory,
    clearCategories,
    sort,
    setSort,
  };
}
