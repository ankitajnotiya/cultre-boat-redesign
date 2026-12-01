"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Menu, Search, ShoppingBag, Sparkles, X } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { products, imageUrl } from "../app/data/products";
import { useStore } from "./StoreProvider";

const links = [
  { href: "/", label: "Home" },
  { href: "/collections", label: "Shop all" },
  { href: "/about", label: "About Us" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const { count, setBagOpen } = useStore();
  const matches = useMemo(() => {
    const term = query.trim().toLowerCase();
    return term
      ? products.filter((product) => `${product.name} ${product.category} ${product.description} ${product.color}`.toLowerCase().includes(term)).slice(0, 4)
      : products.slice(0, 3);
  }, [query]);

  function closeMenu() {
    setMenuOpen(false);
  }

  function submitSearch(event) {
    event.preventDefault();
    const term = query.trim();
    router.push(term ? `/collections?search=${encodeURIComponent(term)}` : "/collections");
    setSearchOpen(false);
  }

  return (
    <header className="site-header">
      <div className="nav-inner">
        <Link className="brand-lockup" href="/" onClick={closeMenu} aria-label="Cultreboat home">
          <span className="brand-icon"><Sparkles size={21} strokeWidth={1.8} /></span>
          <span className="brand-copy"><strong>Cultreboat</strong><small>MADE OF MANY STORIES</small></span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map((link) => <Link className={pathname === link.href ? "nav-link active" : "nav-link"} href={link.href} key={link.href}>{link.label}</Link>)}
        </nav>

        <div className="nav-actions">
          <button className={`nav-icon ${searchOpen ? "selected" : ""}`} onClick={() => { setSearchOpen((open) => !open); setQuery(""); }} aria-label={searchOpen ? "Close search" : "Search pieces"} aria-expanded={searchOpen}>{searchOpen ? <X size={19} /> : <Search size={19} />}</button>
          <button className="nav-icon bag-button" onClick={() => setBagOpen(true)} aria-label={`Open bag, ${count} items`}><ShoppingBag size={19} />{count > 0 && <span className="bag-count">{count}</span>}</button>
          <Link className="button button-primary nav-cta" href="/collections">Explore pieces <ArrowRight size={16} /></Link>
          <button className="mobile-menu-button" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </div>

      <AnimatePresence>
        {searchOpen && <motion.div className="search-panel" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
          <label htmlFor="site-search">Find something meaningful</label>
          <form onSubmit={submitSearch}>
            <div className="search-input-wrap"><Search size={18} /><input id="site-search" autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Try ceramics, lighting, textiles..." /><button type="button" onClick={() => setSearchOpen(false)} aria-label="Close search"><X size={18} /></button></div>
            <button className="search-submit" type="submit">{query.trim() ? "See all results" : "Browse all pieces"} <ArrowRight size={14} /></button>
          </form>
          <div className="search-results">
            <span className="search-results-title">{query.trim() ? "Matching pieces" : "Popular right now"}</span>
            {matches.length ? matches.map((product) => <Link href={`/products/${product.id}`} key={product.id} onClick={() => setSearchOpen(false)}><img src={imageUrl(product.image, 100)} alt="" /><span>{product.name}<small>{product.category} · ₹{product.price.toLocaleString("en-IN")}</small></span><ArrowRight size={15} /></Link>) : <p>No pieces found. Try another search or browse all pieces.</p>}
          </div>
        </motion.div>}
      </AnimatePresence>

      <AnimatePresence>
        {menuOpen && <motion.nav className="mobile-nav" aria-label="Mobile navigation" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: .24 }}>
          {links.map((link, index) => <Link href={link.href} className={pathname === link.href ? "mobile-nav-link active" : "mobile-nav-link"} key={link.href} onClick={closeMenu}><span>0{index + 1}</span>{link.label}<ArrowRight size={17} /></Link>)}
          <p>Little things, made with meaning.</p>
        </motion.nav>}
      </AnimatePresence>
    </header>
  );
}
