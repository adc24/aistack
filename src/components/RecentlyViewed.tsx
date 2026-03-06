import { Clock } from "lucide-react";
import { AITool } from "@/data/tools";
import ToolCard from "./ToolCard";

interface RecentlyViewedProps {
  tools: AITool[];
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
}

const RecentlyViewed = ({ tools, bookmarks, onToggleBookmark }: RecentlyViewedProps) => {
  if (tools.length === 0) return null;

  return (
    <section className="container mx-auto px-4 py-8">
      <div className="mb-6 flex items-center gap-2">
        <Clock className="h-5 w-5 text-primary" />
        <h2 className="text-2xl font-bold text-foreground">Recently Viewed</h2>
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {tools.slice(0, 4).map((tool, i) => (
          <ToolCard
            key={tool.id}
            tool={tool}
            index={i}
            isBookmarked={bookmarks.includes(tool.id)}
            onToggleBookmark={() => onToggleBookmark(tool.id)}
          />
        ))}
      </div>
    </section>
  );
};

export default RecentlyViewed;
