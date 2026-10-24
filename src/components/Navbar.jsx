import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { profile } from "../data/profile.js";
import Monogram from "./Monogram.jsx";

const NAV_ITEMS = [
  { label: "About", hash: "about" },
  { label: "Experience", hash: "experience" },
  { label: "Projects", hash: "projects" },
  { label: "Skills", hash: "skills" },
  { label: "Certifications", hash: "certifications" },
  { label: "Achievements", hash: "achievements" },
  { label: "Contact", hash: "contact" },
];

export default function Navbar() {
  const location = useLocation();
  const isHome = location.pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return undefined;
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.hash)).filter(
      Boolean,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveHash(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  const handleNavClick = (e, hash) => {
    if (!isHome) return;
    e.preventDefault();
    document.getElementById(hash)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        scrolled ? "border-b border-line bg-ink/85 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <div
        className={`container-edit flex items-center justify-between transition-all duration-300 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <Link to="/" className="flex items-center gap-2.5">
          <Monogram size="text-base" />
          <span className="h-3 w-px bg-line" />
          <span className="font-display text-sm tracking-tight text-paper">
            {profile.brand}
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = isHome && activeHash === item.hash;
            return (
              <Link
                key={item.hash}
                to={`/#${item.hash}`}
                onClick={(e) => handleNavClick(e, item.hash)}
                className="group relative py-1 label-meta transition hover:text-paper"
              >
                <span className={active ? "text-signal" : ""}>{item.label}</span>
                <span
                  className={`absolute -bottom-0.5 left-0 h-px bg-signal transition-all duration-300 ${
                    active ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          className="border border-line p-2 text-paper transition hover:border-signal hover:text-signal lg:hidden"
        >
          <Menu size={18} />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex flex-col bg-ink p-6 lg:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2.5">
                <Monogram size="text-base" />
                <span className="h-3 w-px bg-line" />
                <span className="font-display text-sm text-paper">{profile.brand}</span>
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
                className="border border-line p-2 text-paper"
              >
                <X size={18} />
              </button>
            </div>
            <nav className="mt-16 flex flex-col gap-6">
              {NAV_ITEMS.map((item, i) => (
                <motion.div
                  key={item.hash}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  className="flex items-baseline gap-4"
                >
                  <span className="archive-label">{String(i + 1).padStart(2, "0")}</span>
                  <Link
                    to={`/#${item.hash}`}
                    onClick={(e) => handleNavClick(e, item.hash)}
                    className="font-display text-3xl text-paper transition hover:text-signal"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
