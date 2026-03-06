import { AITool } from "@/data/tools";
import ToolCard from "./ToolCard";

interface ToolGridProps {
  title: string;
  tools: AITool[];
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
}

const ToolGrid = ({ title, tools, bookmarks, onToggleBookmark }: ToolGridProps) => {
  if (tools.length === 0) return null;

  return (
    <section className="container mx-auto px-4 py-8">
      <h2 className="mb-6 text-2xl font-bold text-foreground">{title}</h2>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {tools.map((tool, i) => (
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

export default ToolGrid;
