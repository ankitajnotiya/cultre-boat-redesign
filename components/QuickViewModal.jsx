"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check, X } from "lucide-react";
import Link from "next/link";
import { imageUrl } from "../app/data/products";
import { useStore } from "./StoreProvider";

export default function QuickViewModal({ product, onClose }) {
  const { addToBag } = useStore();

  return (
    <AnimatePresence>
      {product && (
        <motion.div className="modal-backdrop" role="presentation" onMouseDown={(event) => event.target === event.currentTarget && onClose()} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.section className="quick-view" role="dialog" aria-modal="true" aria-labelledby="quick-view-title" initial={{ opacity: 0, y: 20, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 14, scale: .98 }} transition={{ duration: .22 }}>
            <button className="icon-button quick-close" onClick={onClose} aria-label="Close quick view"><X /></button>
            <div className="quick-image"><img src={imageUrl(product.image, 900)} alt={product.alt} /></div>
            <div className="quick-copy">
              <span className="eyebrow">{product.category} · {product.badge}</span>
              <h2 id="quick-view-title">{product.name}</h2>
              <p>{product.description}</p>
              <strong className="product-price">₹{product.price.toLocaleString("en-IN")}</strong>
              <button className="button button-primary quick-add" onClick={() => addToBag(product)}><Check size={17} /> Add to bag</button>
              <Link className="text-link" href={`/products/${product.id}`} onClick={onClose}>View piece details <ArrowUpRight size={16} /></Link>
            </div>
          </motion.section>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
