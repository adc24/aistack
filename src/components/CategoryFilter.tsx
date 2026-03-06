import { CATEGORIES, CATEGORY_ICONS } from "@/data/tools";

interface CategoryFilterProps {
  selected: string | null;
  onSelect: (cat: string | null) => void;
  counts?: Record<string, number>;
}

const CategoryFilter = ({ selected, onSelect, counts }: CategoryFilterProps) => {
  return (
    <section className="container mx-auto px-4 py-8">
      <h2 className="mb-4 text-lg font-semibold text-foreground">Categories</h2>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => onSelect(null)}
          className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
            selected === null
              ? "bg-primary text-primary-foreground shadow-md"
              : "bg-secondary text-secondary-foreground hover:bg-accent"
          }`}
        >
          All
        </button>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => onSelect(cat === selected ? null : cat)}
            className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
              cat === selected
                ? "bg-primary text-primary-foreground shadow-md"
                : "bg-secondary text-secondary-foreground hover:bg-accent"
            }`}
          >
            {CATEGORY_ICONS[cat]} {cat}
            {counts && counts[cat] ? (
              <span className="ml-1.5 rounded-full bg-primary/10 px-1.5 text-xs font-semibold text-primary">
                {counts[cat]}
              </span>
            ) : null}
          </button>
        ))}
      </div>
    </section>
  );
};

export default CategoryFilter;
