"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { imageUrl, products } from "../app/data/products";

const reelProducts = products.slice(0, 5);
const reelDuration = 4800;

export default function ProductReel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const product = reelProducts[activeIndex];

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % reelProducts.length);
    }, reelDuration);

    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  return (
    <motion.section
      className="product-reel"
      aria-labelledby="product-reel-title"
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: .2 }}
      transition={{ duration: .65, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="product-reel-panel">
        <div className="product-reel-visual" aria-live="polite">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              className="product-reel-slide"
              key={product.id}
              initial={{ opacity: 0, scale: 1.035 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: .99 }}
              transition={{ duration: .65, ease: "easeOut" }}
            >
              <img src={imageUrl(product.image, 1300)} alt={product.alt} loading="lazy" />
              <div className="product-reel-shade" />
              <span className="product-reel-badge">{product.badge}</span>
              <span className="product-reel-credit">CULTREBOAT COLLECTION · 0{activeIndex + 1}</span>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="product-reel-copy">
          <div className="product-reel-heading">
            <span className="eyebrow">Little things, made to be lived with</span>
            <span className="product-reel-count">0{activeIndex + 1} <i>/</i> 0{reelProducts.length}</span>
          </div>
          <h2 id="product-reel-title">A little something<br /><em>on repeat.</em></h2>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              className="product-reel-details"
              key={product.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: .25 }}
            >
              <span className="product-reel-category">{product.category} <i>·</i> {product.badge}</span>
              <h3>{product.name}</h3>
              <p>{product.description}</p>
              <div className="product-reel-actions">
                <strong>₹{product.price.toLocaleString("en-IN")}</strong>
                <Link href={`/products/${product.id}`}>Meet this piece <ArrowUpRight size={15} /></Link>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="product-reel-picker" aria-label="Choose a featured piece">
            {reelProducts.map((item, index) => (
              <button
                type="button"
                key={item.id}
                className={index === activeIndex ? "active" : ""}
                aria-label={`Show ${item.name}`}
                aria-pressed={index === activeIndex}
                onClick={() => setActiveIndex(index)}
              >
                <span className={index === activeIndex && !prefersReducedMotion ? "product-reel-progress" : ""} style={{ "--reel-duration": `${reelDuration}ms` }} />
              </button>
            ))}
          </div>
          <Link className="product-reel-all" href="/collections">Explore the whole collection <ArrowRight size={15} /></Link>
        </div>
      </div>
    </motion.section>
  );
}
