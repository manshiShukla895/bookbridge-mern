import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Mail, MapPin, MessageSquare, Phone, UserRound } from "lucide-react";
import api, { getAuthConfig, resolveImageUrl } from "../api/client";
import RatingStars from "../components/RatingStars";
import PageLoader from "../components/PageLoader";
import { useAuth } from "../context/AuthContext";
import { formatCurrency, formatDate } from "../utils/formatters";

function BookDetailsPage() {
  const { id } = useParams();
  const { user, token, isAuthenticated } = useAuth();
  const [book, setBook] = useState(null);
  const [reviewsData, setReviewsData] = useState({ reviews: [], stats: { avgRating: 0, reviewCount: 0 } });
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");
      const { data: bookData } = await api.get(`/books/${id}`);
      setBook(bookData);

      const { data: reviewData } = await api.get(`/reviews/${bookData.seller._id}`);
      setReviewsData(reviewData);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to load the book details.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [id]);

  const handleReviewSubmit = async (event) => {
    event.preventDefault();

    try {
      setSubmitting(true);
      await api.post(
        "/reviews",
        {
          seller: book.seller._id,
          rating: reviewForm.rating,
          comment: reviewForm.comment
        },
        getAuthConfig(token)
      );
      setReviewForm({ rating: 5, comment: "" });
      await loadData();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to save your review.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="page-shell">
        <PageLoader message="Loading book details..." />
      </div>
    );
  }

  if (error && !book) {
    return (
      <div className="page-shell">
        <div className="rounded-3xl border border-rose-200 bg-rose-50 px-6 py-5 text-rose-700">{error}</div>
      </div>
    );
  }

  const isSeller = user?._id === book?.seller?._id;

  return (
    <div className="page-shell space-y-10">
      <section className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="overflow-hidden rounded-[2rem] bg-white shadow-soft">
          <img
            src={resolveImageUrl(book.image)}
            alt={book.title}
            className="h-full min-h-[360px] w-full object-cover"
          />
        </div>

        <div className="space-y-6">
          <div className="glass-card p-6">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-brand-100 px-4 py-2 text-sm font-semibold text-brand-700">
                {book.condition}
              </span>
              <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-600">
                {book.status}
              </span>
            </div>

            <h1 className="font-heading text-4xl font-bold text-slate-900">{book.title}</h1>
            <p className="mt-2 text-lg text-slate-500">by {book.author}</p>

            <div className="mt-5 flex items-center gap-4">
              <p className="font-heading text-4xl font-extrabold text-brand-700">{formatCurrency(book.price)}</p>
              <RatingStars
                value={reviewsData.stats.avgRating}
                reviewCount={reviewsData.stats.reviewCount}
                showLabel
              />
            </div>

            <p className="mt-6 leading-8 text-slate-600">{book.description}</p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Course</p>
                <p className="mt-2 font-semibold text-slate-900">{book.course || "General reading"}</p>
              </div>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Campus</p>
                <p className="mt-2 font-semibold text-slate-900">{book.university || "Independent seller"}</p>
              </div>
            </div>

            {book.location && (
              <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm text-slate-600">
                <MapPin className="h-4 w-4" />
                {book.location}
              </div>
            )}
          </div>

          <div className="glass-card p-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm text-slate-500">Seller</p>
                <h2 className="font-heading text-2xl font-bold text-slate-900">{book.seller.name}</h2>
              </div>
              <Link
                to={`/sellers/${book.seller._id}`}
                className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-brand-300 hover:text-brand-700"
              >
                View profile
              </Link>
            </div>

            <div className="mt-5 space-y-3 text-sm text-slate-600">
              <a
                href={`mailto:${book.seller.email}`}
                className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3 hover:bg-slate-100"
              >
                <Mail className="h-4 w-4 text-brand-600" />
                {book.seller.email}
              </a>
              <a
                href={`tel:${book.seller.phone}`}
                className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3 hover:bg-slate-100"
              >
                <Phone className="h-4 w-4 text-brand-600" />
                {book.seller.phone}
              </a>
            </div>

            {isSeller && (
              <Link to={`/sell/${book._id}`} className="primary-button mt-5 w-full">
                Edit your listing
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
        <div className="glass-card p-6">
          <div className="mb-6 flex items-center gap-3">
            <MessageSquare className="h-5 w-5 text-brand-600" />
            <div>
              <h2 className="font-heading text-2xl font-bold text-slate-900">Seller reviews</h2>
              <p className="text-sm text-slate-500">Feedback from buyers who traded with this seller.</p>
            </div>
          </div>

          <div className="space-y-4">
            {reviewsData.reviews.length ? (
              reviewsData.reviews.map((review) => (
                <div key={review._id} className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="rounded-full bg-brand-100 p-3 text-brand-700">
                        <UserRound className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900">{review.reviewer?.name}</p>
                        <p className="text-xs text-slate-500">{formatDate(review.createdAt)}</p>
                      </div>
                    </div>
                    <RatingStars value={review.rating} />
                  </div>
                  <p className="mt-4 text-sm leading-7 text-slate-600">{review.comment || "No written feedback shared."}</p>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-5 py-8 text-center text-slate-500">
                No reviews yet for this seller.
              </div>
            )}
          </div>
        </div>

        <div className="glass-card p-6">
          <h2 className="font-heading text-2xl font-bold text-slate-900">Leave a review</h2>
          <p className="mt-2 text-sm text-slate-500">
            Help other students understand what it&apos;s like buying from this seller.
          </p>

          {!isAuthenticated ? (
            <div className="mt-6 rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-5 py-8 text-center">
              <p className="text-slate-600">Log in to rate and review this seller.</p>
              <Link to="/login" className="primary-button mt-5">
                Log in
              </Link>
            </div>
          ) : isSeller ? (
            <div className="mt-6 rounded-2xl border border-dashed border-slate-200 bg-slate-50 px-5 py-8 text-center text-slate-600">
              You can&apos;t review your own seller profile.
            </div>
          ) : (
            <form onSubmit={handleReviewSubmit} className="mt-6 space-y-5">
              <div>
                <p className="mb-3 text-sm font-medium text-slate-600">Rating</p>
                <RatingStars
                  value={reviewForm.rating}
                  onChange={(rating) => setReviewForm((current) => ({ ...current, rating }))}
                  interactive
                  size={24}
                />
              </div>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-600">Comment</span>
                <textarea
                  rows="5"
                  value={reviewForm.comment}
                  onChange={(event) =>
                    setReviewForm((current) => ({ ...current, comment: event.target.value }))
                  }
                  className="input-field resize-none"
                  placeholder="Was the seller responsive? Was the book condition accurate?"
                />
              </label>

              {error && (
                <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                  {error}
                </div>
              )}

              <button type="submit" className="primary-button w-full" disabled={submitting}>
                {submitting ? "Saving review..." : "Submit review"}
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}

export default BookDetailsPage;
