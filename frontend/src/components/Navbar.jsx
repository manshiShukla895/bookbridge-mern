import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { BookOpen, Menu, Plus, ShoppingBag, User, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const navLinkClass = ({ isActive }) =>
  `rounded-full px-4 py-2 text-sm font-semibold transition ${
    isActive ? "bg-brand-100 text-brand-700" : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
  }`;

function Navbar() {
  const [open, setOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-white/70 bg-white/80 backdrop-blur-xl">
      <div className="page-shell">
        <div className="flex items-center justify-between gap-4 py-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-500 text-white shadow-glow">
              <BookOpen className="h-5 w-5" />
            </div>
            <div>
              <p className="font-heading text-xl font-bold text-slate-900">BookBridge</p>
              <p className="text-xs text-slate-500">Marketplace for student readers</p>
            </div>
          </Link>

          <nav className="hidden items-center gap-2 lg:flex">
            <NavLink to="/" className={navLinkClass}>
              Browse
            </NavLink>
            {isAuthenticated && (
              <>
                <NavLink to="/sell" className={navLinkClass}>
                  Sell a Book
                </NavLink>
                <NavLink to="/dashboard" className={navLinkClass}>
                  My Listings
                </NavLink>
              </>
            )}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            {isAuthenticated ? (
              <>
                <Link to="/sell" className="secondary-button gap-2">
                  <Plus className="h-4 w-4" />
                  Add listing
                </Link>
                <button onClick={logout} className="primary-button">
                  Sign out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="secondary-button">
                  Log in
                </Link>
                <Link to="/register" className="primary-button">
                  Join BookBridge
                </Link>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => setOpen((current) => !current)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-200 bg-white text-slate-700 lg:hidden"
            aria-label="Toggle navigation"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="glass-card mb-4 animate-rise p-4 lg:hidden">
            <div className="flex flex-col gap-2">
              <NavLink to="/" onClick={() => setOpen(false)} className={navLinkClass}>
                <span className="inline-flex items-center gap-2">
                  <ShoppingBag className="h-4 w-4" />
                  Browse books
                </span>
              </NavLink>

              {isAuthenticated ? (
                <>
                  <NavLink to="/sell" onClick={() => setOpen(false)} className={navLinkClass}>
                    <span className="inline-flex items-center gap-2">
                      <Plus className="h-4 w-4" />
                      Sell a book
                    </span>
                  </NavLink>
                  <NavLink to="/dashboard" onClick={() => setOpen(false)} className={navLinkClass}>
                    <span className="inline-flex items-center gap-2">
                      <User className="h-4 w-4" />
                      {user?.name || "My account"}
                    </span>
                  </NavLink>
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setOpen(false);
                    }}
                    className="primary-button mt-2"
                  >
                    Sign out
                  </button>
                </>
              ) : (
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <Link to="/login" onClick={() => setOpen(false)} className="secondary-button">
                    Log in
                  </Link>
                  <Link to="/register" onClick={() => setOpen(false)} className="primary-button">
                    Sign up
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

export default Navbar;
