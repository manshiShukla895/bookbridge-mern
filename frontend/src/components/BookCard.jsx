import { Link } from "react-router-dom";
import { ArrowRight, MapPin, Tag } from "lucide-react";
import RatingStars from "./RatingStars";
import { formatCurrency, formatRelativeDate } from "../utils/formatters";
import { resolveImageUrl } from "../api/client";

function BookCard({ book }) {
  return (
    <article className="group glass-card flex h-full flex-col overflow-hidden transition duration-300 hover:-translate-y-1">
      <div className="relative overflow-hidden">
        <img
          src={resolveImageUrl(book.image)}
          alt={book.title}
          className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-700 shadow-sm">
          {book.condition}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            <h3 className="font-heading text-xl font-bold text-slate-900">{book.title}</h3>
            <p className="mt-1 text-sm text-slate-500">by {book.author}</p>
          </div>
          <p className="rounded-2xl bg-brand-50 px-3 py-2 text-lg font-extrabold text-brand-700">
            {formatCurrency(book.price)}
          </p>
        </div>

        <p className="line-clamp-2 text-sm leading-6 text-slate-600">{book.description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {book.course && (
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              <Tag className="h-3 w-3" />
              {book.course}
            </span>
          )}
          {book.location && (
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              <MapPin className="h-3 w-3" />
              {book.location}
            </span>
          )}
        </div>

        <div className="mt-5 border-t border-slate-100 pt-4">
          <p className="text-sm font-semibold text-slate-800">{book.seller?.name}</p>
          <p className="mt-1 text-xs text-slate-500">Listed {formatRelativeDate(book.createdAt)}</p>
          <div className="mt-2">
            <RatingStars
              value={book.sellerStats?.avgRating || 0}
              reviewCount={book.sellerStats?.reviewCount || 0}
              showLabel
              size={16}
            />
          </div>
        </div>

        <Link
          to={`/books/${book._id}`}
          className="mt-5 inline-flex items-center justify-between rounded-2xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-300 hover:bg-brand-50 hover:text-brand-700"
        >
          View details
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}

export default BookCard;
