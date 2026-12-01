"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownUp, SlidersHorizontal } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import ProductCard from "./ProductCard";

export default function CollectionCatalog({ products, categories, initialCategory, initialSearch }) {
  const [category, setCategory] = useState(initialCategory);
  const [query, setQuery] = useState(initialSearch);
  const [sort, setSort] = useState("featured");
  const [mobileFilters, setMobileFilters] = useState(false);

  useEffect(() => {
    setCategory(initialCategory);
    setQuery(initialSearch);
  }, [initialCategory, initialSearch]);

  const visibleProducts = useMemo(() => {
    const term = query.trim().toLowerCase();
    const filtered = products.filter((product) => {
      const inCategory = category === "All pieces" || product.category === category;
      const matchesSearch = !term || `${product.name} ${product.category} ${product.description} ${product.color}`.toLowerCase().includes(term);
      return inCategory && matchesSearch;
    });
    if (sort === "price-low") filtered.sort((a, b) => a.price - b.price);
    if (sort === "price-high") filtered.sort((a, b) => b.price - a.price);
    if (sort === "name") filtered.sort((a, b) => a.name.localeCompare(b.name));
    return filtered;
  }, [products, category, query, sort]);

  return (
    <>
      <div className="catalog-toolbar">
        <div className={`category-filters ${mobileFilters ? "filters-open" : ""}`} aria-label="Filter by category">
          {categories.map((item) => <button key={item} className={category === item ? "filter-chip active" : "filter-chip"} onClick={() => setCategory(item)}>{item}</button>)}
        </div>
        <div className="catalog-controls">
          <button className="mobile-filter-toggle" onClick={() => setMobileFilters((open) => !open)}><SlidersHorizontal size={15} /> Filter</button>
          <label className="sort-control"><ArrowDownUp size={14} /><span>Sort by</span><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort pieces"><option value="featured">Featured</option><option value="price-low">Price: low to high</option><option value="price-high">Price: high to low</option><option value="name">Name</option></select></label>
        </div>
      </div>
      <p className="results-count">{query.trim() ? `Search results for “${query.trim()}” · ${visibleProducts.length} pieces` : `Showing ${visibleProducts.length} considered pieces`}</p>
      <motion.div layout className="product-grid">
        <AnimatePresence mode="popLayout">
          {visibleProducts.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
        </AnimatePresence>
      </motion.div>
      {!visibleProducts.length && <p className="empty-results">No pieces matched “{query.trim()}”. Try a different search or category.</p>}
    </>
  );
}
