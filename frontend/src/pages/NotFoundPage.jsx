import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="page-shell">
      <div className="glass-card mx-auto max-w-3xl px-8 py-12 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-600">404</p>
        <h1 className="mt-4 font-heading text-4xl font-bold text-slate-900">This page has gone missing.</h1>
        <p className="mt-4 text-slate-500">
          The book or page you&apos;re after may have moved. Head back to the marketplace to keep browsing.
        </p>
        <Link to="/" className="primary-button mt-8 inline-flex">
          Return home
        </Link>
      </div>
    </div>
  );
}

export default NotFoundPage;
