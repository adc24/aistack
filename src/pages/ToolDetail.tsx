import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ExternalLink, Star, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AITool, CATEGORY_ICONS } from "@/data/tools";
import StarRating from "@/components/StarRating";
import ToolCard from "@/components/ToolCard";
import { useEffect } from "react";

interface ToolDetailPageProps {
  tools: AITool[];
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
  onRate: (toolId: string, rating: number) => void;
  onVisit: (toolId: string) => void;
  onView: (toolId: string) => void;
}

const ToolDetailPage = ({ tools, bookmarks, onToggleBookmark, onRate, onVisit, onView }: ToolDetailPageProps) => {
  const { id } = useParams();
  const tool = tools.find((t) => t.id === id);

  useEffect(() => {
    if (tool) onView(tool.id);
  }, [tool?.id]);

  if (!tool) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <p className="mb-4 text-lg text-muted-foreground">Tool not found</p>
          <Link to="/"><Button>Go Home</Button></Link>
        </div>
      </div>
    );
  }

  const toolCategories = tool.categories || [];
  const similar = tools
    .filter((t) => t.id !== tool.id && t.categories?.some((c) => toolCategories.includes(c)))
    .slice(0, 4);

  return (
    <div className="min-h-screen">
      <div className="container mx-auto max-w-4xl px-4 py-8">
        <Link to="/" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to tools
        </Link>

        <div className="mb-8 rounded-2xl border bg-card p-8 card-shadow animate-fade-in">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-secondary">
              <img
                src={tool.logo}
                alt={tool.name}
                className="h-14 w-14 object-contain"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = "none";
                  (e.target as HTMLImageElement).parentElement!.innerHTML = `<span class="text-3xl font-bold text-primary">${tool.name[0]}</span>`;
                }}
              />
            </div>
            <div className="flex-1">
              <div className="mb-1 flex flex-wrap items-center gap-2">
                {toolCategories.map((cat) => (
                  <span key={cat} className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                    {CATEGORY_ICONS[cat]} {cat}
                  </span>
                ))}
              </div>
              <h1 className="mb-2 text-3xl font-bold text-foreground">{tool.name}</h1>
              <div className="mb-4 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-star text-star" />
                  {tool.rating.toFixed(1)} ({tool.votes.toLocaleString()} votes)
                </span>
                <span className="flex items-center gap-1">
                  <Eye className="h-4 w-4" />
                  {tool.visits.toLocaleString()} visits
                </span>
              </div>
              <a
                href={tool.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onVisit(tool.id)}
              >
                <Button size="lg" className="gap-2">
                  Visit Website <ExternalLink className="h-4 w-4" />
                </Button>
              </a>
            </div>
          </div>
        </div>

        <div className="mb-8 rounded-2xl border bg-card p-8 card-shadow animate-fade-in" style={{ animationDelay: "100ms" }}>
          <h2 className="mb-4 text-xl font-bold text-foreground">About this Tool</h2>
          <p className="mb-6 leading-relaxed text-muted-foreground">{tool.description}</p>
          <div className="mb-6 flex flex-wrap gap-2">
            {tool.tags.map((tag) => (
              <span key={tag} className="rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground">
                #{tag}
              </span>
            ))}
          </div>
          <div>
            <h3 className="mb-2 text-sm font-semibold text-foreground">Rate this tool</h3>
            <StarRating onRate={(rating) => onRate(tool.id, rating)} />
          </div>
        </div>

        {similar.length > 0 && (
          <div className="animate-fade-in" style={{ animationDelay: "200ms" }}>
            <h2 className="mb-6 text-xl font-bold text-foreground">Similar Tools</h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {similar.map((t, i) => (
                <ToolCard
                  key={t.id}
                  tool={t}
                  index={i}
                  isBookmarked={bookmarks.includes(t.id)}
                  onToggleBookmark={() => onToggleBookmark(t.id)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ToolDetailPage;
