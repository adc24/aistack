import { Star, Bookmark, ExternalLink, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { AITool } from "@/data/tools";

interface ToolCardProps {
  tool: AITool;
  isBookmarked: boolean;
  onToggleBookmark: () => void;
  index?: number;
  showRank?: number;
}

const ToolCard = ({ tool, isBookmarked, onToggleBookmark, index = 0, showRank }: ToolCardProps) => {
  const isTrending = tool.visits > 50000;
  const displayCategory = tool.categories?.[0] || "AI Tools";

  return (
    <div
      className="group relative flex flex-col rounded-xl border bg-card p-5 card-shadow transition-all duration-300 hover:card-shadow-hover hover:-translate-y-1 animate-fade-in"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {showRank && (
        <div className="absolute -left-2 -top-2 flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground shadow-md">
          #{showRank}
        </div>
      )}

      <button
        onClick={(e) => {
          e.preventDefault();
          onToggleBookmark();
        }}
        className="absolute right-3 top-3 rounded-full p-1.5 text-muted-foreground transition-colors hover:text-primary"
      >
        <Bookmark className={`h-4 w-4 ${isBookmarked ? "fill-primary text-primary" : ""}`} />
      </button>

      <div className="mb-4 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-secondary">
          <img
            src={tool.logo}
            alt={tool.name}
            className="h-8 w-8 object-contain"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
              (e.target as HTMLImageElement).parentElement!.innerHTML = `<span class="text-xl font-bold text-primary">${tool.name[0]}</span>`;
            }}
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h3 className="truncate text-base font-semibold text-foreground">{tool.name}</h3>
            {isTrending && (
              <TrendingUp className="h-3.5 w-3.5 shrink-0 text-primary" />
            )}
          </div>
          <div className="flex flex-wrap gap-1">
            {(tool.categories || [displayCategory]).slice(0, 2).map((cat) => (
              <span key={cat} className="text-xs font-medium text-primary">{cat}</span>
            ))}
            {tool.categories && tool.categories.length > 2 && (
              <span className="text-xs text-muted-foreground">+{tool.categories.length - 2}</span>
            )}
          </div>
        </div>
      </div>

      <p className="mb-4 line-clamp-2 flex-1 text-sm text-muted-foreground">
        {tool.description}
      </p>

      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1">
          <Star className="h-4 w-4 fill-star text-star" />
          <span className="text-sm font-semibold text-foreground">{tool.rating.toFixed(1)}</span>
          <span className="text-xs text-muted-foreground">({tool.votes.toLocaleString()})</span>
        </div>
        <Link
          to={`/tool/${tool.id}`}
          className="flex items-center gap-1 rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
        >
          View Details
          <ExternalLink className="h-3 w-3" />
        </Link>
      </div>
    </div>
  );
};

export default ToolCard;
