import { Search } from "lucide-react";

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  toolCount?: number;
}

const HeroSection = ({ searchQuery, onSearchChange, toolCount }: HeroSectionProps) => {
  return (
    <section className="hero-gradient px-4 py-20 text-center">
      <div className="container mx-auto max-w-3xl">
        <h1 className="mb-4 text-4xl font-extrabold tracking-tight text-primary-foreground md:text-5xl lg:text-6xl">
          Discover the Best AI Tools
        </h1>
        <p className="mb-4 text-lg text-primary-foreground/80 md:text-xl">
          Explore, compare, and find AI tools for coding, design, writing, marketing, and more.
        </p>
        {toolCount !== undefined && (
          <p className="mb-8 text-sm font-medium text-primary-foreground/60">
            {toolCount} AI tools and counting
          </p>
        )}
        <div className="relative mx-auto max-w-2xl">
          <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search AI tools by name, category, or tags..."
            className="h-14 w-full rounded-2xl border-0 bg-card pl-12 pr-4 text-base text-foreground shadow-lg outline-none ring-2 ring-transparent placeholder:text-muted-foreground focus:ring-primary/40"
          />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
