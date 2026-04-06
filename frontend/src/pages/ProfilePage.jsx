import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Mail, Phone } from "lucide-react";
import api from "../api/client";
import BookCard from "../components/BookCard";
import PageLoader from "../components/PageLoader";
import RatingStars from "../components/RatingStars";
import { formatDate } from "../utils/formatters";

function ProfilePage() {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [reviewsData, setReviewsData] = useState({ reviews: [], stats: { avgRating: 0, reviewCount: 0 } });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError("");

        const [{ data: userData }, { data: reviewData }] = await Promise.all([
          api.get(`/users/${id}`),
          api.get(`/reviews/${id}`)
        ]);

        setProfile(userData);
        setReviewsData(reviewData);
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Unable to load this seller profile.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [id]);

  if (loading) {
    return (
      <div className="page-shell">
        <PageLoader message="Loading seller profile..." />
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="page-shell">
        <div className="rounded-3xl border border-rose-200 bg-rose-50 px-6 py-5 text-rose-700">{error}</div>
      </div>
    );
  }

  return (
    <div className="page-shell space-y-10">
      <section className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="glass-card p-6">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-brand-100 text-3xl font-bold text-brand-700">
            {profile.user.name.charAt(0).toUpperCase()}
          </div>
          <h1 className="mt-5 font-heading text-3xl font-bold text-slate-900">{profile.user.name}</h1>
          <p className="mt-2 text-slate-500">Member since {formatDate(profile.user.createdAt)}</p>
          <div className="mt-4">
            <RatingStars
              value={reviewsData.stats.avgRating}
              reviewCount={reviewsData.stats.reviewCount}
              showLabel
            />
          </div>

          <div className="mt-6 space-y-3 text-sm text-slate-600">
            <a
              href={`mailto:${profile.user.email}`}
              className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3 hover:bg-slate-100"
            >
              <Mail className="h-4 w-4 text-brand-600" />
              {profile.user.email}
            </a>
            <a
              href={`tel:${profile.user.phone}`}
              className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3 hover:bg-slate-100"
            >
              <Phone className="h-4 w-4 text-brand-600" />
              {profile.user.phone}
            </a>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="glass-card p-6">
            <p className="text-sm text-slate-500">Average rating</p>
            <p className="mt-3 font-heading text-4xl font-bold text-slate-900">{reviewsData.stats.avgRating}</p>
          </div>
          <div className="glass-card p-6">
            <p className="text-sm text-slate-500">Reviews</p>
            <p className="mt-3 font-heading text-4xl font-bold text-slate-900">{reviewsData.stats.reviewCount}</p>
          </div>
          <div className="glass-card p-6">
            <p className="text-sm text-slate-500">Total listings</p>
            <p className="mt-3 font-heading text-4xl font-bold text-slate-900">{profile.stats.totalListings}</p>
          </div>
        </div>
      </section>

      <section className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-600">Seller books</p>
            <h2 className="section-title">Recent listings</h2>
          </div>
          <Link to="/" className="secondary-button">
            Back to marketplace
          </Link>
        </div>

        {profile.books.length ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {profile.books.map((book) => (
              <BookCard key={book._id} book={{ ...book, seller: profile.user, sellerStats: reviewsData.stats }} />
            ))}
          </div>
        ) : (
          <div className="glass-card p-8 text-center text-slate-500">This seller has not posted any books yet.</div>
        )}
      </section>
    </div>
  );
}

export default ProfilePage;
