import { useId } from "react";

interface RatingStarsProps {
  /** Rating from 0 to 5; rendered to the nearest half star. */
  rating: number;
  /** Accessible description, e.g. "Rated 4.7 out of 5 stars". */
  label: string;
}

function Star({ fill, gradientId }: { fill: "full" | "half" | "empty"; gradientId: string }) {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" aria-hidden="true">
      {fill === "half" ? (
        <defs>
          <linearGradient id={gradientId}>
            <stop offset="50%" stopColor="currentColor" />
            <stop offset="50%" stopColor="#d6d3d1" />
          </linearGradient>
        </defs>
      ) : null}
      <path
        fill={
          fill === "full"
            ? "currentColor"
            : fill === "half"
              ? `url(#${gradientId})`
              : "#d6d3d1"
        }
        d="M9.05 2.93c.3-.92 1.6-.92 1.9 0l1.07 3.29a1 1 0 0 0 .95.69h3.46c.97 0 1.37 1.24.59 1.81l-2.8 2.03a1 1 0 0 0-.36 1.12l1.07 3.29c.3.92-.76 1.69-1.54 1.12l-2.8-2.03a1 1 0 0 0-1.18 0l-2.8 2.03c-.78.57-1.84-.2-1.54-1.12l1.07-3.29a1 1 0 0 0-.36-1.12L2.98 8.72c-.78-.57-.38-1.81.59-1.81h3.46a1 1 0 0 0 .95-.69l1.07-3.29Z"
      />
    </svg>
  );
}

export function RatingStars({ rating, label }: RatingStarsProps) {
  const uid = useId();
  const halves = Math.round(Math.min(Math.max(rating, 0), 5) * 2);
  const fills = Array.from({ length: 5 }, (_, i): "full" | "half" | "empty" => {
    if (halves >= (i + 1) * 2) return "full";
    if (halves === i * 2 + 1) return "half";
    return "empty";
  });
  return (
    <span className="inline-flex items-center gap-0.5 text-amber-500">
      <span className="sr-only">{label}</span>
      {fills.map((fill, i) => (
        <Star key={i} fill={fill} gradientId={`${uid}-star-${i}`} />
      ))}
    </span>
  );
}
