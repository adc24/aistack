import { useState, useEffect, useCallback } from "react";
import { AITool, SAMPLE_TOOLS, DOMAIN_CATEGORY_MAP } from "@/data/tools";

const TOOLS_KEY = "aistack_tools";
const BOOKMARKS_KEY = "aistack_bookmarks";
const RECENT_KEY = "aistack_recent";

function loadTools(): AITool[] {
  const stored = localStorage.getItem(TOOLS_KEY);
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      // Migrate old single-category format
      return parsed.map((t: any) => ({
        ...t,
        categories: t.categories || (t.category ? [t.category] : []),
      }));
    } catch {
      return SAMPLE_TOOLS;
    }
  }
  localStorage.setItem(TOOLS_KEY, JSON.stringify(SAMPLE_TOOLS));
  return SAMPLE_TOOLS;
}

function loadBookmarks(): string[] {
  const stored = localStorage.getItem(BOOKMARKS_KEY);
  return stored ? JSON.parse(stored) : [];
}

function loadRecent(): string[] {
  const stored = localStorage.getItem(RECENT_KEY);
  return stored ? JSON.parse(stored) : [];
}

/** Extract a clean name from a domain */
export function domainToName(domain: string): string {
  // Remove common TLDs and www
  const clean = domain.replace(/^www\./, "");
  const name = clean.split(".")[0];
  return name.charAt(0).toUpperCase() + name.slice(1);
}

/** Auto-suggest categories based on domain */
export function suggestCategories(domain: string): string[] {
  const clean = domain.replace(/^www\./, "");
  if (DOMAIN_CATEGORY_MAP[clean]) return DOMAIN_CATEGORY_MAP[clean];
  // Check partial matches
  for (const [key, cats] of Object.entries(DOMAIN_CATEGORY_MAP)) {
    if (clean.includes(key) || key.includes(clean)) return cats;
  }
  return [];
}

export function useToolsStore() {
  const [tools, setTools] = useState<AITool[]>(loadTools);
  const [bookmarks, setBookmarks] = useState<string[]>(loadBookmarks);
  const [recentIds, setRecentIds] = useState<string[]>(loadRecent);

  useEffect(() => localStorage.setItem(TOOLS_KEY, JSON.stringify(tools)), [tools]);
  useEffect(() => localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks)), [bookmarks]);
  useEffect(() => localStorage.setItem(RECENT_KEY, JSON.stringify(recentIds)), [recentIds]);

  const addTool = useCallback((tool: Omit<AITool, "id" | "rating" | "votes" | "visits" | "dateAdded" | "domain">) => {
    const domain = new URL(tool.url).hostname.replace("www.", "");
    const nameLower = tool.name.toLowerCase();

    const exists = tools.some(
      (t) => t.name.toLowerCase() === nameLower || t.domain === domain
    );
    if (exists) return { success: false, message: "This AI tool already exists in AIStack." };

    const newTool: AITool = {
      ...tool,
      id: Date.now().toString(),
      domain,
      rating: 0,
      votes: 0,
      visits: 0,
      dateAdded: new Date().toISOString().split("T")[0],
    };
    setTools((prev) => [newTool, ...prev]);
    return { success: true, message: "Tool submitted successfully!" };
  }, [tools]);

  const rateTool = useCallback((toolId: string, rating: number) => {
    setTools((prev) =>
      prev.map((t) => {
        if (t.id !== toolId) return t;
        const newVotes = t.votes + 1;
        const newRating = (t.rating * t.votes + rating) / newVotes;
        return { ...t, rating: Math.round(newRating * 10) / 10, votes: newVotes };
      })
    );
  }, []);

  const visitTool = useCallback((toolId: string) => {
    setTools((prev) =>
      prev.map((t) => (t.id === toolId ? { ...t, visits: t.visits + 1 } : t))
    );
  }, []);

  const toggleBookmark = useCallback((toolId: string) => {
    setBookmarks((prev) =>
      prev.includes(toolId) ? prev.filter((id) => id !== toolId) : [...prev, toolId]
    );
  }, []);

  const addRecent = useCallback((toolId: string) => {
    setRecentIds((prev) => {
      const filtered = prev.filter((id) => id !== toolId);
      return [toolId, ...filtered].slice(0, 10);
    });
  }, []);

  return { tools, addTool, rateTool, visitTool, bookmarks, toggleBookmark, recentIds, addRecent };
}
