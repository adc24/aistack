import { Link } from "react-router-dom";
import { ArrowLeft, Bookmark } from "lucide-react";
import { AITool } from "@/data/tools";
import ToolCard from "@/components/ToolCard";

interface BookmarksPageProps {
  tools: AITool[];
  bookmarks: string[];
  onToggleBookmark: (id: string) => void;
}

const BookmarksPage = ({ tools, bookmarks, onToggleBookmark }: BookmarksPageProps) => {
  const bookmarkedTools = tools.filter((t) => bookmarks.includes(t.id));

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <Link to="/" className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="h-4 w-4" /> Back to tools
        </Link>

        <h1 className="mb-2 text-3xl font-bold text-foreground">
          <Bookmark className="mr-2 inline h-7 w-7 text-primary" />
          Bookmarked Tools
        </h1>
        <p className="mb-8 text-muted-foreground">Your saved AI tools for quick access.</p>

        {bookmarkedTools.length === 0 ? (
          <div className="py-20 text-center">
            <Bookmark className="mx-auto mb-4 h-12 w-12 text-muted-foreground/30" />
            <p className="text-lg text-muted-foreground">No bookmarks yet. Start saving tools you like!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {bookmarkedTools.map((tool, i) => (
              <ToolCard
                key={tool.id}
                tool={tool}
                index={i}
                isBookmarked
                onToggleBookmark={() => onToggleBookmark(tool.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default BookmarksPage;
