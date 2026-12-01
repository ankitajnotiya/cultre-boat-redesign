"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { imageUrl, products } from "../app/data/products";

const moments = [
  {
    label: "Slow mornings",
    productId: "weekend-serving-tray",
    description: "For chai, an open window and nowhere in particular to be.",
  },
  {
    label: "A softer corner",
    productId: "everyday-heirloom-throw",
    description: "A familiar chair, a good book and one more reason to stay.",
  },
  {
    label: "Evening glow",
    productId: "sundown-table-lamp",
    description: "A gentler light for the moment the day begins to slow.",
  },
];

export default function AboutUs() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const moment = moments[activeIndex];
  const product = products.find((item) => item.id === moment.productId);

  return (
    <section className="about-moments" aria-labelledby="about-moments-title">
      <div className="about-moments-panel">
        <div className="about-moments-heading">
          <div>
            <span className="eyebrow">Good things find their place</span>
            <h2 id="about-moments-title">Made for the little<br /><em>moments.</em></h2>
          </div>
          <p>Choose a moment. We&apos;ll show you a piece that feels right at home in it.</p>
        </div>
        <div className="about-moments-layout">
          <div className="about-moment-choices" aria-label="Choose a moment">
            {moments.map((item, index) => (
              <button
                type="button"
                key={item.productId}
                className={`about-moment-choice ${index === activeIndex ? "active" : ""}`}
                aria-pressed={index === activeIndex}
                onClick={() => setActiveIndex(index)}
              >
                <span>0{index + 1}</span>
                <strong>{item.label}</strong>
                <i />
              </button>
            ))}
          </div>
          <div className="about-moment-stage" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                className="about-moment-card"
                key={moment.productId}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: reduceMotion ? 0 : .28 }}
              >
                <div className="about-moment-image">
                  <img src={imageUrl(product.image, 900)} alt={product.alt} loading="lazy" />
                  <span>{product.category} · {product.color}</span>
                </div>
                <div className="about-moment-copy">
                  <span className="eyebrow">A small part of your day</span>
                  <h3>{moment.label}</h3>
                  <p>{moment.description}</p>
                  <Link href={`/products/${product.id}`}>Meet the {product.name.toLowerCase()} <ArrowUpRight size={15} /></Link>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
