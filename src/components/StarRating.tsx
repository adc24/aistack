import { Star } from "lucide-react";
import { useState } from "react";

interface StarRatingProps {
  onRate: (rating: number) => void;
}

const StarRating = ({ onRate }: StarRatingProps) => {
  const [hover, setHover] = useState(0);
  const [selected, setSelected] = useState(0);

  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
          onClick={() => {
            setSelected(star);
            onRate(star);
          }}
          className="transition-transform hover:scale-110"
        >
          <Star
            className={`h-6 w-6 ${
              star <= (hover || selected)
                ? "fill-star text-star"
                : "text-muted-foreground/30"
            }`}
          />
        </button>
      ))}
      {selected > 0 && (
        <span className="ml-2 text-sm text-muted-foreground">Thanks for rating!</span>
      )}
    </div>
  );
};

export default StarRating;
