interface SortBarProps {
  sortBy: string;
  onSortChange: (sort: string) => void;
}

const SortBar = ({ sortBy, onSortChange }: SortBarProps) => {
  const options = [
    { value: "rating", label: "Top Rated" },
    { value: "newest", label: "Newest" },
    { value: "visits", label: "Most Visited" },
  ];

  return (
    <div className="container mx-auto flex items-center gap-2 px-4">
      <span className="text-sm font-medium text-muted-foreground">Sort by:</span>
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onSortChange(opt.value)}
          className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-all ${
            sortBy === opt.value
              ? "bg-primary text-primary-foreground"
              : "bg-secondary text-secondary-foreground hover:bg-accent"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
};

export default SortBar;
