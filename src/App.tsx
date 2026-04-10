import { useState } from "react";
import { AlertCircle, Brain, SearchX } from "lucide-react";
import { useInsights } from "@/hooks/useInsights";
import type { Insight } from "@/types/insight";
import { SearchBar } from "@/components/SearchBar";
import { CategoryFilter } from "@/components/CategoryFilter";
import { SortSelect } from "@/components/SortSelect";
import { InsightCard } from "@/components/InsightCard";
import { InsightModal } from "@/components/InsightModal";
import { SkeletonCard } from "@/components/SkeletonCard";

export default function App() {
  const {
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
  } = useInsights();

  const [selectedInsight, setSelectedInsight] = useState<Insight | null>(null);

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-border bg-card/80 backdrop-blur-md">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 py-4">
            <Brain className="h-7 w-7 text-primary" />
            <h1 className="text-xl font-bold tracking-tight">
              Insights Dashboard
            </h1>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Toolbar */}
        <section className="space-y-4" aria-label="Filters and search">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1">
              <SearchBar value={search} onChange={setSearch} />
            </div>
            <SortSelect value={sort} onChange={setSort} />
          </div>
          <CategoryFilter
            selected={selectedCategories}
            onToggle={toggleCategory}
            onClear={clearCategories}
          />
        </section>

        {/* Results count */}
        {!isLoading && !error && (
          <p className="text-sm text-muted-foreground">
            Showing{" "}
            <span className="font-semibold text-foreground">
              {filtered.length}
            </span>{" "}
            insight{filtered.length !== 1 ? "s" : ""}
          </p>
        )}

        {/* Error state */}
        {error && (
          <div
            role="alert"
            className="flex flex-col items-center gap-3 py-16 text-center"
          >
            <AlertCircle className="h-12 w-12 text-destructive" />
            <h2 className="text-lg font-semibold">Something went wrong</h2>
            <p className="text-muted-foreground max-w-md">{error}</p>
          </div>
        )}

        {/* Loading state */}
        {isLoading && (
          <div
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
            aria-busy="true"
            aria-label="Loading insights"
          >
            {Array.from({ length: 9 }, (_, i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!isLoading && !error && filtered.length === 0 && (
          <div className="flex flex-col items-center gap-3 py-16 text-center">
            <SearchX className="h-12 w-12 text-muted-foreground/50" />
            <h2 className="text-lg font-semibold">No insights found</h2>
            <p className="text-muted-foreground max-w-md">
              Try adjusting your search or filters to find what you're looking
              for.
            </p>
            <button
              onClick={() => {
                setSearch("");
                clearCategories();
              }}
              className="mt-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Clear all filters
            </button>
          </div>
        )}

        {/* Card grid */}
        {!isLoading && !error && filtered.length > 0 && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((insight) => (
              <InsightCard
                key={insight.id}
                insight={insight}
                onClick={() => setSelectedInsight(insight)}
              />
            ))}
          </div>
        )}
      </main>

      {/* Detail modal */}
      {selectedInsight && (
        <InsightModal
          insight={selectedInsight}
          onClose={() => setSelectedInsight(null)}
        />
      )}
    </div>
  );
}
