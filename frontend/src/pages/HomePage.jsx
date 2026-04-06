import { useDeferredValue, useEffect, useState } from "react";
import { Search, SlidersHorizontal, Sparkles } from "lucide-react";
import api from "../api/client";
import BookCard from "../components/BookCard";
import BookCardSkeleton from "../components/BookCardSkeleton";
import Pagination from "../components/Pagination";
import { conditions, sortOptions } from "../utils/constants";

function HomePage() {
  const [filters, setFilters] = useState({
    search: "",
    condition: "",
    sort: "newest",
    minPrice: "",
    maxPrice: "",
    page: 1
  });
  const [data, setData] = useState({ books: [], pages: 1, totalBooks: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const deferredSearch = useDeferredValue(filters.search);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        setLoading(true);
        setError("");

        const { data: response } = await api.get("/books", {
          params: {
            search: deferredSearch || undefined,
            condition: filters.condition || undefined,
            sort: filters.sort,
            minPrice: filters.minPrice || undefined,
            maxPrice: filters.maxPrice || undefined,
            page: filters.page
          }
        });

        setData(response);
      } catch (requestError) {
        setError(requestError.response?.data?.message || "Unable to load books right now.");
      } finally {
        setLoading(false);
      }
    };

    fetchBooks();
  }, [
    deferredSearch,
    filters.condition,
    filters.sort,
    filters.minPrice,
    filters.maxPrice,
    filters.page
  ]);

  const updateFilter = (key, value) => {
    setFilters((current) => ({
      ...current,
      [key]: value,
      page: key === "page" ? value : 1
    }));
  };

  const clearFilters = () => {
    setFilters({
      search: "",
      condition: "",
      sort: "newest",
      minPrice: "",
      maxPrice: "",
      page: 1
    });
  };

  return (
    <div className="page-shell space-y-10">
      <section className="relative overflow-hidden rounded-[2rem] bg-market-grid px-6 py-10 shadow-soft sm:px-10 lg:px-12">
        <div className="absolute right-8 top-10 hidden h-28 w-28 rounded-full bg-brand-200/60 blur-3xl lg:block" />
        <div className="absolute bottom-10 right-24 hidden h-24 w-24 rounded-full bg-emerald-200/60 blur-3xl lg:block" />
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.9fr] lg:items-center">
          <div className="max-w-3xl animate-rise">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-brand-700 shadow-sm">
              <Sparkles className="h-4 w-4" />
              Smart marketplace for campus book swaps
            </div>
            <h1 className="font-heading text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl">
              Buy affordable second-hand books and sell last semester&apos;s stack in minutes.
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
              Explore trusted student listings, compare condition and pricing, and contact verified sellers without leaving campus life behind.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="glass-card p-5">
                <p className="text-sm text-slate-500">Active books</p>
                <p className="mt-2 font-heading text-3xl font-bold text-slate-900">{data.totalBooks}</p>
              </div>
              <div className="glass-card p-5">
                <p className="text-sm text-slate-500">Easy filters</p>
                <p className="mt-2 font-heading text-3xl font-bold text-slate-900">Search</p>
              </div>
              <div className="glass-card p-5">
                <p className="text-sm text-slate-500">Ratings built in</p>
                <p className="mt-2 font-heading text-3xl font-bold text-slate-900">5 stars</p>
              </div>
            </div>
          </div>

          <div className="glass-card animate-float p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="rounded-2xl bg-brand-100 p-3 text-brand-700">
                <SlidersHorizontal className="h-5 w-5" />
              </div>
              <div>
                <p className="font-heading text-xl font-bold text-slate-900">Find your next read</p>
                <p className="text-sm text-slate-500">Search by title, author, course, or campus</p>
              </div>
            </div>

            <div className="space-y-4">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-600">Search books</span>
                <div className="relative">
                  <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={filters.search}
                    onChange={(event) => updateFilter("search", event.target.value)}
                    placeholder="Design of Machinery, Organic Chemistry..."
                    className="input-field pl-11"
                  />
                </div>
              </label>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-600">Condition</span>
                  <select
                    value={filters.condition}
                    onChange={(event) => updateFilter("condition", event.target.value)}
                    className="input-field"
                  >
                    <option value="">All conditions</option>
                    {conditions.map((condition) => (
                      <option key={condition} value={condition}>
                        {condition}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-600">Sort by</span>
                  <select
                    value={filters.sort}
                    onChange={(event) => updateFilter("sort", event.target.value)}
                    className="input-field"
                  >
                    {sortOptions.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-600">Min price</span>
                  <input
                    type="number"
                    min="0"
                    value={filters.minPrice}
                    onChange={(event) => updateFilter("minPrice", event.target.value)}
                    placeholder="500"
                    className="input-field"
                  />
                </label>

                <label className="block">
                  <span className="mb-2 block text-sm font-medium text-slate-600">Max price</span>
                  <input
                    type="number"
                    min="0"
                    value={filters.maxPrice}
                    onChange={(event) => updateFilter("maxPrice", event.target.value)}
                    placeholder="2000"
                    className="input-field"
                  />
                </label>
              </div>

              <button type="button" onClick={clearFilters} className="secondary-button w-full">
                Reset filters
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.22em] text-brand-600">Marketplace</p>
            <h2 className="section-title">Fresh listings from student sellers</h2>
            <p className="mt-2 text-slate-500">
              Browse curated listings with pricing, condition details, and trusted seller ratings.
            </p>
          </div>
          <div className="rounded-full bg-white px-4 py-2 text-sm text-slate-500 shadow-soft">
            {loading ? "Loading books..." : `${data.totalBooks} books found`}
          </div>
        </div>

        {error ? (
          <div className="rounded-3xl border border-rose-200 bg-rose-50 px-5 py-4 text-rose-700">{error}</div>
        ) : loading ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <BookCardSkeleton key={index} />
            ))}
          </div>
        ) : data.books.length ? (
          <>
            <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {data.books.map((book) => (
                <BookCard key={book._id} book={book} />
              ))}
            </div>

            <Pagination
              currentPage={filters.page}
              totalPages={data.pages}
              onPageChange={(page) => updateFilter("page", page)}
            />
          </>
        ) : (
          <div className="glass-card p-8 text-center">
            <h3 className="font-heading text-2xl font-bold text-slate-900">No books match those filters</h3>
            <p className="mt-3 text-slate-500">
              Try broadening your search or clearing the price and condition filters.
            </p>
            <button type="button" onClick={clearFilters} className="primary-button mt-6">
              Show all books
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

export default HomePage;
