import { useState, useMemo } from "react";
import HeroSection from "@/components/HeroSection";
import CategoryFilter from "@/components/CategoryFilter";
import ToolGrid from "@/components/ToolGrid";
import SortBar from "@/components/SortBar";
import RecentlyViewed from "@/components/RecentlyViewed";
import CategoryShowcase from "@/components/CategoryShowcase";
import { AITool, CATEGORIES } from "@/data/tools";

interface IndexPageProps {
  tools: AITool[];
  bookmarks: string[];
  recentIds: string[];
  onToggleBookmark: (id: string) => void;
}

const IndexPage = ({ tools, bookmarks, recentIds, onToggleBookmark }: IndexPageProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState("rating");

  const filtered = useMemo(() => {
    let result = [...tools];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.name.toLowerCase().includes(q) ||
          t.categories.some((c) => c.toLowerCase().includes(q)) ||
          t.tags.some((tag) => tag.toLowerCase().includes(q)) ||
          t.description.toLowerCase().includes(q)
      );
    }
    if (selectedCategory) {
      result = result.filter((t) => t.categories.includes(selectedCategory));
    }
    if (sortBy === "rating") result.sort((a, b) => b.rating - a.rating);
    else if (sortBy === "newest") result.sort((a, b) => b.dateAdded.localeCompare(a.dateAdded));
    else if (sortBy === "visits") result.sort((a, b) => b.visits - a.visits);
    return result;
  }, [tools, searchQuery, selectedCategory, sortBy]);

  const featured = useMemo(
    () => tools.slice().sort((a, b) => b.rating - a.rating).slice(0, 4),
    [tools]
  );

  const trending = useMemo(
    () => tools.slice().sort((a, b) => b.visits - a.visits).slice(0, 4),
    [tools]
  );

  const recentTools = useMemo(
    () => recentIds.map((id) => tools.find((t) => t.id === id)).filter(Boolean) as AITool[],
    [recentIds, tools]
  );

  // Category counts — a tool can appear in multiple categories
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    tools.forEach((t) => {
      t.categories.forEach((cat) => {
        counts[cat] = (counts[cat] || 0) + 1;
      });
    });
    return counts;
  }, [tools]);

  // Tools grouped by category, sorted by rating within each
  const categoryGroups = useMemo(() => {
    return CATEGORIES
      .filter((cat) => categoryCounts[cat] > 0)
      .map((cat) => ({
        category: cat,
        tools: tools
          .filter((t) => t.categories.includes(cat))
          .sort((a, b) => b.rating - a.rating),
      }));
  }, [tools, categoryCounts]);

  const showCurated = !searchQuery && !selectedCategory;

  return (
    <div className="min-h-screen">
      <HeroSection searchQuery={searchQuery} onSearchChange={setSearchQuery} toolCount={tools.length} />
      <CategoryFilter selected={selectedCategory} onSelect={setSelectedCategory} counts={categoryCounts} />

      {showCurated ? (
        <>
          {recentTools.length > 0 && (
            <RecentlyViewed tools={recentTools} bookmarks={bookmarks} onToggleBookmark={onToggleBookmark} />
          )}
          <ToolGrid title="⭐ Top Rated AI Tools" tools={featured} bookmarks={bookmarks} onToggleBookmark={onToggleBookmark} />
          <ToolGrid title="🔥 Trending AI Tools" tools={trending} bookmarks={bookmarks} onToggleBookmark={onToggleBookmark} />
          
          <div className="container mx-auto px-4 py-6">
            <h2 className="mb-2 text-2xl font-bold text-foreground">Browse by Category</h2>
            <p className="mb-6 text-sm text-muted-foreground">Tools ranked by ratings within each category</p>
          </div>
          {categoryGroups.map((group) => (
            <CategoryShowcase
              key={group.category}
              category={group.category}
              tools={group.tools}
              bookmarks={bookmarks}
              onToggleBookmark={onToggleBookmark}
            />
          ))}
        </>
      ) : (
        <>
          <SortBar sortBy={sortBy} onSortChange={setSortBy} />
          <ToolGrid
            title={selectedCategory ? selectedCategory : `Search results for "${searchQuery}"`}
            tools={filtered}
            bookmarks={bookmarks}
            onToggleBookmark={onToggleBookmark}
          />
          {filtered.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-lg text-muted-foreground">No tools found. Try a different search or category.</p>
            </div>
          )}
        </>
      )}

      <footer className="border-t py-8 text-center text-sm text-muted-foreground">
        <p>© 2026 AIStack — Discover the Best AI Tools</p>
      </footer>
    </div>
  );
};

export default IndexPage;
