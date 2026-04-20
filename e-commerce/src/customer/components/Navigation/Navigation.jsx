import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link, useNavigate } from "react-router-dom";
import {
  Bars3Icon,
  XMarkIcon,
  MagnifyingGlassIcon,
  ShoppingBagIcon,
  SunIcon,
  MoonIcon,
} from "@heroicons/react/24/outline";

const navItems = [
  { name: "New", path: "/" },
  { name: "Women", path: "/women" },
  { name: "Men", path: "/men" },
  { name: "Collections", path: "/collections" },
  { name: "Studio", path: "/studio" },
];

export default function Navigation({ cartCount }) {
  const [open, setOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme-dark");
    if (savedTheme === "true") {
      document.body.classList.add("theme-dark");
      setDarkMode(true);
    }
  }, []);

  const toggleTheme = () => {
    const nextMode = !darkMode;
    setDarkMode(nextMode);

    if (nextMode) {
      document.body.classList.add("theme-dark");
      localStorage.setItem("theme-dark", "true");
    } else {
      document.body.classList.remove("theme-dark");
      localStorage.setItem("theme-dark", "false");
    }
  };

  return (
    <>
      <div className="relative z-50 border-b border-white/10 bg-black text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-center px-6 py-2 text-[11px] font-medium uppercase tracking-[0.25em] text-white/75 md:px-10">
          Premium shipping • curated drops • modern essentials
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-[rgba(148,163,184,0.15)] bg-[rgba(255,255,255,0.72)] backdrop-blur-2xl supports-[backdrop-filter]:bg-[rgba(255,255,255,0.55)]">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setOpen(true)}
              className="rounded-full border border-[rgba(148,163,184,0.2)] p-2 text-slate-700 transition hover:bg-white/60 md:hidden"
            >
              <Bars3Icon className="h-5 w-5" />
            </button>

            <Link to="/" className="text-xl font-semibold tracking-[0.3em] text-slate-950">
              AURORA
            </Link>
          </div>

          <div className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.path}
                className="text-sm font-medium text-slate-600 transition hover:text-slate-950"
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button className="rounded-full border border-[rgba(148,163,184,0.2)] p-2 text-slate-700 transition hover:bg-white/60">
              <MagnifyingGlassIcon className="h-5 w-5" />
            </button>

            <button
              onClick={toggleTheme}
              className="rounded-full border border-[rgba(148,163,184,0.2)] p-2 text-slate-700 transition hover:bg-white/60"
            >
              {darkMode ? (
                <SunIcon className="h-5 w-5" />
              ) : (
                <MoonIcon className="h-5 w-5" />
              )}
            </button>

            <button
              onClick={() => navigate('/cart')}
              className="relative rounded-full border border-[rgba(148,163,184,0.2)] p-2 text-slate-700 transition hover:bg-white/60"
            >
              <ShoppingBagIcon className="h-5 w-5" />
              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-slate-950 text-[10px] font-semibold text-white">
                {cartCount}
              </span>
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {open && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setOpen(false)}
                className="fixed inset-0 z-40 bg-black/40 md:hidden"
              />

              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", stiffness: 220, damping: 24 }}
                className="fixed left-0 top-0 z-50 h-full w-[82%] max-w-sm border-r border-white/10 bg-[rgba(15,23,42,0.96)] p-6 text-white backdrop-blur-2xl md:hidden"
              >
                <div className="mb-10 flex items-center justify-between">
                  <span className="text-lg font-semibold tracking-[0.24em]">AURORA</span>
                  <button
                    onClick={() => setOpen(false)}
                    className="rounded-full border border-white/10 p-2"
                  >
                    <XMarkIcon className="h-5 w-5" />
                  </button>
                </div>

                <div className="flex flex-col gap-5">
                  {navItems.map((item) => (
                    <Link
                      key={item.name}
                      to={item.path}
                      onClick={() => setOpen(false)}
                      className="text-base font-medium text-white/80 transition hover:text-white"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>

                <button
                  onClick={() => {
                    setOpen(false);
                    navigate('/cart');
                  }}
                  className="mt-6 w-full rounded-full bg-white px-5 py-3 text-sm font-semibold text-black"
                >
                  Open Bag ({cartCount})
                </button>

                <div className="mt-10 rounded-[24px] border border-white/10 bg-white/5 p-5">
                  <p className="text-xs uppercase tracking-[0.22em] text-white/50">
                    New Arrival
                  </p>
                  <h3 className="mt-3 text-xl font-semibold">Monochrome Drop</h3>
                  <p className="mt-2 text-sm leading-6 text-white/65">
                    Minimal essentials with cinematic styling and premium layering.
                  </p>
                  <button className="mt-5 rounded-full bg-white px-5 py-3 text-sm font-semibold text-black">
                    Shop Now
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}