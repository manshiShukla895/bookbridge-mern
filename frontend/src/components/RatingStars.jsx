import { Star } from "lucide-react";

function RatingStars({
  value = 0,
  onChange,
  interactive = false,
  size = 18,
  showLabel = false,
  reviewCount
}) {
  const fullValue = Math.round(value);

  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => {
          const filled = star <= fullValue;

          if (interactive) {
            return (
              <button
                key={star}
                type="button"
                onClick={() => onChange?.(star)}
                className="transition hover:scale-110"
              >
                <Star
                  size={size}
                  className={filled ? "fill-amber-400 text-amber-400" : "text-slate-300"}
                />
              </button>
            );
          }

          return (
            <Star
              key={star}
              size={size}
              className={filled ? "fill-amber-400 text-amber-400" : "text-slate-300"}
            />
          );
        })}
      </div>

      {showLabel && (
        <span className="text-sm text-slate-500">
          {value ? `${value.toFixed(1)} rating` : "No rating yet"}
          {typeof reviewCount === "number" ? ` · ${reviewCount} reviews` : ""}
        </span>
      )}
    </div>
  );
}

export default RatingStars;
