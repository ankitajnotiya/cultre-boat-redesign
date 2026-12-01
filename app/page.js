import { ArrowRight, ArrowUpRight, BadgeCheck, Heart, Truck } from "lucide-react";
import Link from "next/link";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";
import ProductReel from "../components/ProductReel";
import { products, imageUrl } from "./data/products";

const categories = [
  { title: "Ceramics", count: "Pieces with character", image: "photo-1578749556568-bc2c40e68b61", href: "/collections?category=Ceramics", className: "category-tile ceramics-tile" },
  { title: "Textiles", count: "Soft things, slow made", image: "photo-1584100936595-c0654b55a2e2", href: "/collections?category=Textiles", className: "category-tile textiles-tile" },
  { title: "Lighting", count: "A warmer kind of glow", image: "photo-1507473885765-e6ed057f782c", href: "/collections?category=Lighting", className: "category-tile lighting-tile" },
  { title: "Art & objects", count: "Little things to keep", image: "photo-1577083552431-6e5fd01aa342", href: "/collections?category=Art+%26+objects", className: "category-tile objects-tile" },
];

export default function HomePage() {
  const featured = products.slice(0, 4);

  return (
    <>
      <section className="home-hero">
        <div className="hero-copy">
          <div className="hero-pill"><span>THE SLOW-MADE EDIT</span><span>Little things, made with meaning</span></div>
          <h1>Keep a little<br /><em>culture</em> close.</h1>
          <p>Handmade pieces for the way you live now. Rooted in old-world craft, made by real hands, and ready to become part of your everyday.</p>
          <div className="hero-actions"><Link className="button button-primary" href="/collections">Find your something <ArrowRight size={17} /></Link><Link className="button button-quiet" href="/about">Get to know us <ArrowUpRight size={16} /></Link></div>
          <div className="trust-row"><span><BadgeCheck /> Made by real hands</span><span><Heart /> Kept for a long time</span><span><Truck /> Sent with care</span></div>
        </div>
        <div className="hero-visual">
          <img className="hero-room" src={imageUrl("photo-1600210492486-724fe5c67fb0", 1500)} alt="A warm, thoughtfully styled living room with handmade home pieces" fetchPriority="high" />
          <div className="hero-image-shade" />
          <div className="floating-note note-top"><span className="floating-icon">✿</span><span><strong>Made slowly</strong><small>Never made in a hurry</small></span></div>
          <div className="hero-caption"><span>COLLECTED, NOT MASS-MADE</span><strong>Everyday heirlooms</strong></div>
          <div className="floating-note note-bottom"><span className="floating-icon">✧</span><span><strong>One-of-a-kind</strong><small>Your piece has its own story</small></span></div>
          <Link className="hero-visual-arrow" href="/collections" aria-label="Explore all pieces"><ArrowRight /></Link>
        </div>
      </section>

      <section className="values-strip" aria-label="Our values">
        <span><i>01</i> Made by real hands</span><span><i>02</i> Thoughtful by design</span><span><i>03</i> Sent with care</span><span className="values-note">A little more meaning in the everyday <span>✳</span></span>
      </section>

      <section className="section-block categories-section">
        <Reveal className="section-heading">
          <div><span className="eyebrow">Good things for your everyday</span><h2>Find your kind<br />of <em>something.</em></h2></div>
          <Link className="text-link" href="/collections">Shop all pieces <ArrowUpRight /></Link>
        </Reveal>
        <div className="category-grid">
          {categories.map((category, index) => <Reveal className={category.className} delay={index * .06} whileHover={{ y: -6 }} whileTap={{ scale: .985 }} key={category.title}>
            <Link href={category.href} className="category-link">
              <img src={imageUrl(category.image, 900)} alt={`${category.title} handmade homeware`} loading="lazy" />
              <span className="category-overlay" />
              <span className="category-copy"><small>{category.count}</small><strong>{category.title}</strong></span>
              <span className="category-arrow"><ArrowUpRight /></span>
            </Link>
          </Reveal>)}
        </div>
      </section>

      <section className="section-block featured-section">
        <Reveal className="section-heading">
          <div><span className="eyebrow">A few favourites, for a reason</span><h2>Pieces to keep<br /><em>close.</em></h2></div>
          <Link className="text-link" href="/collections">Browse the collection <ArrowUpRight /></Link>
        </Reveal>
        <div className="product-grid">
          {featured.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
        </div>
      </section>

      <section className="story-split">
        <div className="story-image-wrap"><img src={imageUrl("photo-1600210492486-724fe5c67fb0", 1200)} alt="Sunlit living space featuring carefully collected home objects" loading="lazy" /><span className="image-stamp">MADE OF MANY STORIES</span></div>
        <Reveal className="story-copy">
          <span className="eyebrow">A little about the way we make</span>
          <h2>Made slowly.<br />Loved <em>daily.</em></h2>
          <p>We believe the things around us should mean a little more. So we look for the thoughtful details, the hands behind the work and the pieces that feel right at home from day one.</p>
          <Link className="button button-outline" href="/about">Our story <ArrowUpRight size={16} /></Link>
          <div className="story-signoff"><span>01 — 03</span><span>Craft, considered for everyday</span></div>
        </Reveal>
      </section>

      <ProductReel />

      <section className="maker-band">
        <div className="maker-text"><span className="eyebrow">The people behind the pieces</span><h2>Good things<br />take <em>good hands.</em></h2><p>We celebrate thoughtful making, time-honoured techniques and the people who bring each piece to life.</p><Link className="text-link" href="/journal">Read the maker notes <ArrowUpRight /></Link></div>
        <div className="maker-images"><img src={imageUrl("photo-1452860606245-08befc0ff44b", 700)} alt="Artisan hands at work in a creative studio" loading="lazy" /><img src={imageUrl("photo-1490312278390-ab64016e0aa9", 700)} alt="Hand-finished wooden home object" loading="lazy" /></div>
        <div className="maker-index">HANDMADE · HEARTFELT · EVERYDAY</div>
      </section>

      <section className="journal-preview">
        <Reveal className="section-heading"><div><span className="eyebrow">Notes from the slow side</span><h2>Stories worth<br /><em>staying for.</em></h2></div><Link className="text-link" href="/journal">Visit the journal <ArrowUpRight /></Link></Reveal>
        <div className="journal-preview-grid">
          {[
            { title: "The beauty of things made slowly", type: "MAKING NOTES", image: "photo-1452860606245-08befc0ff44b" },
            { title: "A home that feels like your own", type: "LIVING WITH", image: "photo-1616486338812-3dadae4b4ace" },
            { title: "A few objects, a thousand stories", type: "COLLECTED THOUGHTS", image: "photo-1578500494198-246f612d3b3d" },
          ].map((article, index) => <Reveal className="journal-preview-card" delay={index * .07} whileHover={{ y: -6 }} whileTap={{ scale: .99 }} key={article.title}><Link href="/journal"><img src={imageUrl(article.image, 700)} alt="" loading="lazy" /><span>{article.type}</span><h3>{article.title}</h3><span className="read-link">Read the story <ArrowUpRight /></span></Link></Reveal>)}
        </div>
      </section>

      <section className="home-cta"><div><span className="eyebrow">A good place to begin</span><h2>Find the piece that<br />feels like <em>you.</em></h2></div><Link className="button button-primary" href="/collections">Explore the collection <ArrowRight /></Link></section>
    </>
  );
}
