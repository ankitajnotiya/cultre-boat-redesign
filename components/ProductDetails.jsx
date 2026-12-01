"use client";

import { ArrowLeft, ArrowRight, Check, Minus, Plus, Sparkles } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { imageUrl } from "../app/data/products";
import { useStore } from "./StoreProvider";

export default function ProductDetails({ product, related }) {
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addToBag } = useStore();

  function addProduct() {
    addToBag(product, quantity);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  return (
    <>
      <section className="product-detail">
        <div className="product-gallery">
          <div className="product-main-image"><img src={imageUrl(product.image, 1300)} alt={product.alt} /></div>
          <div className="product-secondary-image"><img src={imageUrl(product.altImage, 750)} alt={`${product.name} styled in a home`} loading="lazy" /></div>
          <span className="gallery-caption">A little story for your everyday</span>
        </div>
        <div className="product-detail-copy">
          <div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><Link href="/collections">Shop all</Link><span>/</span><span>{product.name}</span></div>
          <span className="eyebrow">{product.category} · {product.badge}</span>
          <h1>{product.name}</h1>
          <strong className="detail-price">₹{product.price.toLocaleString("en-IN")}</strong>
          <p className="detail-description">{product.description}</p>
          <div className="detail-spec"><span>Colour</span><strong>{product.color}</strong></div>
          <div className="detail-spec"><span>Material</span><strong>{product.material}</strong></div>
          <div className="detail-add-row"><div className="quantity-selector"><button onClick={() => setQuantity((value) => Math.max(1, value - 1))} aria-label="Decrease quantity"><Minus /></button><span>{quantity}</span><button onClick={() => setQuantity((value) => value + 1)} aria-label="Increase quantity"><Plus /></button></div><button className="button button-primary detail-add" onClick={addProduct}>{added ? <><Check /> Added to your bag</> : <>Add to bag <ArrowRight /></>}</button></div>
          <p className="detail-note"><Sparkles size={15} /> Each piece may carry small variations from the making process.</p>
          <div className="detail-accordion"><details><summary>A little more about this piece</summary><p>{product.description} Made with care and chosen to bring a little more meaning to everyday living.</p></details><details><summary>Care & keeping</summary><p>For the longest life, follow the material-specific care guidance included with your piece.</p></details><details><summary>Delivery notes</summary><p>Delivery options and charges will be shown at checkout.</p></details></div>
          <Link className="text-link back-link" href="/collections"><ArrowLeft /> Back to all pieces</Link>
        </div>
      </section>
      <section className="piece-editorial">
        <div className="piece-editorial-image"><img src={imageUrl(product.altImage, 1000)} alt={`${product.name} styled in a home`} loading="lazy" /></div>
        <div className="piece-editorial-copy"><span className="eyebrow">A closer look · {product.category}</span><h2>A small detail<br />that feels like <em>you.</em></h2><p>{product.description}</p><div className="piece-material"><span>Material</span><strong>{product.material}</strong></div><div className="piece-material"><span>Colour</span><strong>{product.color}</strong></div></div>
      </section>
      <section className="piece-values">
        <div><span className="eyebrow">A few things we love</span><h2>Made for your<br /><em>everyday.</em></h2></div>
        <div className="piece-value-grid"><article><span>01</span><h3>Considered details</h3><p>Thoughtful finishes bring a little character to the everyday.</p></article><article><span>02</span><h3>Easy to live with</h3><p>A useful, lovely piece that can find its place in your home.</p></article><article><span>03</span><h3>Room for your story</h3><p>Make it your own, and let it become part of the moments you keep.</p></article></div>
      </section>
      <section className="related-section section-block"><div className="section-heading"><div><span className="eyebrow">You might also like</span><h2>Keep looking.</h2></div><Link className="text-link" href="/collections">Shop all <ArrowRight /></Link></div><div className="related-grid">{related.slice(0, 3).map((item) => <Link className="related-card" href={`/products/${item.id}`} key={item.id}><img src={imageUrl(item.image, 700)} alt={item.alt} loading="lazy" /><span>{item.name}</span><strong>₹{item.price.toLocaleString("en-IN")}</strong></Link>)}</div></section>
    </>
  );
}
