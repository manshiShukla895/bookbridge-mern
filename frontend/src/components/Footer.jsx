import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="border-t border-white/70 bg-white/80">
      <div className="page-shell py-8">
        <div className="flex flex-col gap-6 rounded-3xl bg-slate-900 px-6 py-8 text-white shadow-soft sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-heading text-2xl font-bold">Keep campus books in circulation.</p>
            <p className="mt-2 text-sm text-slate-300">
              BookBridge helps students save money, clear shelves, and make every semester a little lighter.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/"
              className="rounded-full border border-white/15 px-4 py-2 text-sm text-slate-200 transition hover:border-brand-400 hover:text-white"
            >
              Browse listings
            </Link>
            <Link
              to="/sell"
              className="rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-600"
            >
              Start selling
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
