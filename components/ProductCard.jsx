"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Plus } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { imageUrl } from "../app/data/products";
import { useStore } from "./StoreProvider";
import QuickViewModal from "./QuickViewModal";

export default function ProductCard({ product, index = 0 }) {
  const [quickView, setQuickView] = useState(false);
  const { addToBag } = useStore();

  return (
    <>
      <motion.article className="product-card" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} whileHover={{ y: -7 }} whileTap={{ scale: .985 }} viewport={{ once: true, amount: .12 }} transition={{ duration: .35, delay: (index % 4) * .06 }}>
        <div className="product-image-wrap">
          <Link className="product-image-link" href={`/products/${product.id}`} aria-label={`View ${product.name}`}>
            <img className="product-image" src={imageUrl(product.image, 800)} alt={product.alt} loading="lazy" />
            <img className="product-image product-image-alt" src={imageUrl(product.altImage || product.image, 800)} alt="" loading="lazy" />
          </Link>
          {product.badge && <span className="product-badge">{product.badge}</span>}
          <button className="quick-view-trigger" onClick={() => setQuickView(true)}><span>Quick view</span><ArrowUpRight size={15} /></button>
          <button className="quick-add-icon" onClick={() => addToBag(product)} aria-label={`Add ${product.name} to bag`}><Plus /></button>
        </div>
        <div className="product-info">
          <div><Link href={`/products/${product.id}`} className="product-name">{product.name}</Link><span className="product-category">{product.category} · {product.color}</span></div>
          <span className="product-price">₹{product.price.toLocaleString("en-IN")}</span>
        </div>
      </motion.article>
      <QuickViewModal product={quickView ? product : null} onClose={() => setQuickView(false)} />
    </>
  );
}
