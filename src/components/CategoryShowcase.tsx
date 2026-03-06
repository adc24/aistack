import { AITool, CATEGORY_ICONS } from "@/data/tools";
import ToolCard from "./ToolCard";

interface CategoryShowcaseProps {
  category: string;
  tools: AITool[];
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
}

const CategoryShowcase = ({ category, tools, bookmarks, onToggleBookmark }: CategoryShowcaseProps) => {
  return (
    <section className="container mx-auto px-4 pb-8">
      <div className="mb-4 flex items-center gap-2">
        <span className="text-xl">{CATEGORY_ICONS[category]}</span>
        <h3 className="text-lg font-bold text-foreground">{category}</h3>
        <span className="rounded-full bg-secondary px-2.5 py-0.5 text-xs font-semibold text-muted-foreground">
          {tools.length} tool{tools.length !== 1 ? "s" : ""}
        </span>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {tools.map((tool, i) => (
          <ToolCard
            key={tool.id}
            tool={tool}
            index={i}
            isBookmarked={bookmarks.includes(tool.id)}
            onToggleBookmark={() => onToggleBookmark(tool.id)}
            showRank={i + 1}
          />
        ))}
      </div>
    </section>
  );
};

export default CategoryShowcase;
