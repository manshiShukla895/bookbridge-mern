import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Edit3, Plus, Trash2 } from "lucide-react";
import api, { getAuthConfig, resolveImageUrl } from "../api/client";
import PageLoader from "../components/PageLoader";
import { useAuth } from "../context/AuthContext";
import { formatCurrency, formatRelativeDate } from "../utils/formatters";

function DashboardPage() {
  const { token, user } = useAuth();
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadListings = async () => {
    try {
      setLoading(true);
      setError("");
      const { data } = await api.get("/books/mine/listings", getAuthConfig(token));
      setBooks(data);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to load your listings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadListings();
  }, [token]);

  const handleDelete = async (bookId) => {
    const confirmed = window.confirm("Delete this listing?");
    if (!confirmed) {
      return;
    }

    try {
      await api.delete(`/books/${bookId}`, getAuthConfig(token));
      await loadListings();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Unable to delete this listing.");
    }
  };

  const availableCount = books.filter((book) => book.status === "available").length;
  const soldCount = books.filter((book) => book.status === "sold").length;

  if (loading) {
    return (
      <div className="page-shell">
        <PageLoader message="Loading your listings..." />
      </div>
    );
  }

  return (
    <div className="page-shell space-y-8">
      <section className="rounded-[2rem] bg-slate-900 px-6 py-8 text-white shadow-soft sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-brand-200">Dashboard</p>
            <h1 className="mt-3 font-heading text-4xl font-bold">Welcome back, {user?.name}</h1>
            <p className="mt-3 max-w-2xl text-slate-300">
              Manage your active listings, adjust pricing, and keep your seller presence sharp.
            </p>
          </div>

          <Link to="/sell" className="primary-button gap-2">
            <Plus className="h-4 w-4" />
            Add new listing
          </Link>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl bg-white/10 p-5">
            <p className="text-sm text-slate-300">Total listings</p>
            <p className="mt-2 font-heading text-3xl font-bold">{books.length}</p>
          </div>
          <div className="rounded-3xl bg-white/10 p-5">
            <p className="text-sm text-slate-300">Available now</p>
            <p className="mt-2 font-heading text-3xl font-bold">{availableCount}</p>
          </div>
          <div className="rounded-3xl bg-white/10 p-5">
            <p className="text-sm text-slate-300">Marked sold</p>
            <p className="mt-2 font-heading text-3xl font-bold">{soldCount}</p>
          </div>
        </div>
      </section>

      {error && <div className="rounded-3xl border border-rose-200 bg-rose-50 px-6 py-4 text-rose-700">{error}</div>}

      {books.length ? (
        <section className="grid gap-5">
          {books.map((book) => (
            <article
              key={book._id}
              className="grid gap-5 rounded-[2rem] border border-slate-200 bg-white p-5 shadow-soft md:grid-cols-[220px_1fr_auto]"
            >
              <img
                src={resolveImageUrl(book.image)}
                alt={book.title}
                className="h-48 w-full rounded-[1.5rem] object-cover md:h-full"
              />

              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold text-brand-700">
                    {book.condition}
                  </span>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                    {book.status}
                  </span>
                </div>
                <div>
                  <h2 className="font-heading text-2xl font-bold text-slate-900">{book.title}</h2>
                  <p className="mt-1 text-sm text-slate-500">by {book.author}</p>
                </div>
                <p className="text-sm leading-7 text-slate-600">{book.description}</p>
                <p className="text-sm text-slate-500">Updated {formatRelativeDate(book.updatedAt)}</p>
              </div>

              <div className="flex flex-col justify-between gap-4">
                <p className="font-heading text-3xl font-bold text-brand-700">{formatCurrency(book.price)}</p>
                <div className="grid gap-3">
                  <Link to={`/books/${book._id}`} className="secondary-button">
                    View
                  </Link>
                  <Link to={`/sell/${book._id}`} className="secondary-button gap-2">
                    <Edit3 className="h-4 w-4" />
                    Edit
                  </Link>
                  <button
                    type="button"
                    onClick={() => handleDelete(book._id)}
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-rose-200 px-5 py-3 font-semibold text-rose-600 transition hover:bg-rose-50"
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      ) : (
        <div className="glass-card p-10 text-center">
          <h2 className="font-heading text-3xl font-bold text-slate-900">No listings yet</h2>
          <p className="mt-3 text-slate-500">
            Create your first listing and start reaching buyers on campus.
          </p>
          <Link to="/sell" className="primary-button mt-6 inline-flex">
            Create a listing
          </Link>
        </div>
      )}
    </div>
  );
}

export default DashboardPage;
