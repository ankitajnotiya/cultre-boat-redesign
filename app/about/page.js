import { ArrowRight, Heart, Leaf, Sparkles, HandHeart } from "lucide-react";
import Link from "next/link";
import AboutUs from "../../components/AboutUs";
import ProductCard from "../../components/ProductCard";
import Reveal from "../../components/Reveal";
import { imageUrl, products } from "../data/products";

export const metadata = { title: "About us | Cultreboat" };

const values = [
  { icon: HandHeart, title: "Made by real hands", text: "We look for the human touch—the small details, subtle variations and care that make a piece feel personal." },
  { icon: Leaf, title: "Thoughtful by nature", text: "We celebrate considered materials, mindful making and objects chosen to stay in your home for a long time." },
  { icon: Heart, title: "Made to be lived with", text: "Not too precious to use. Our favourites are the ones that find their way into your everyday rituals." },
  { icon: Sparkles, title: "A story in every piece", text: "Each object carries a little character. We want you to make it part of your own story, too." },
];

const details = [
  { id: "sundown-table-lamp", label: "01 / LIGHT", title: "A softer kind of glow", text: "A warm pool of light can make an ordinary corner feel like somewhere to pause." },
  { id: "daybreak-cushion", label: "02 / TEXTURE", title: "Room to settle in", text: "A little texture brings comfort to the places where everyday life happens." },
  { id: "weekend-serving-tray", label: "03 / RITUAL", title: "Useful, then beloved", text: "The pieces we keep close are often the ones we reach for without thinking." },
];

export default function AboutPage() {
  return (
    <>
      <section className="story-page-hero">
        <div className="story-page-copy"><div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><span>About us</span></div><span className="eyebrow">Made of many stories</span><h1>Rooted in craft.<br /><em>Made for living.</em></h1><p>We believe the things around us should mean a little more. Cultreboat brings together thoughtful pieces, human hands and stories worth keeping close.</p></div>
        <div className="story-page-image"><img src={imageUrl("photo-1600210492486-724fe5c67fb0", 1200)} alt="A warm home interior, layered with thoughtfully chosen objects" /></div>
      </section>

      <section className="manifesto-section"><Reveal><span className="eyebrow">Our little belief</span><h2>Less hurry.<br />More <em>meaning.</em></h2><p>We make room for the pieces that feel different because they were made with care, not churned out in a rush.</p></Reveal></section>

      <section className="section-block about-pieces">
        <Reveal className="section-heading"><div><span className="eyebrow">A few things we hold close</span><h2>Chosen with care.<br /><em>Made for living.</em></h2></div><Link className="text-link" href="/collections">Browse every piece <ArrowRight /></Link></Reveal>
        <div className="product-grid">{products.slice(0, 3).map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}</div>
      </section>

      <AboutUs />

      <section className="section-block about-process">
        <Reveal className="section-heading"><div><span className="eyebrow">From thoughtful hands to your home</span><h2>A slower kind<br />of making.</h2></div><p>Good things take time. Here&apos;s the way we think about every piece we bring into the collection.</p></Reveal>
        <div className="process-grid">
          {[["01", "Look for the story", "We seek out pieces with a point of view, a thoughtful detail or a tradition worth sharing."], ["02", "Choose with care", "Materials, finish and feeling all matter. We pick the pieces we would love to live with ourselves."], ["03", "Make room for life", "The best things are used often. Each piece is chosen to find a place in your everyday rituals."]].map(([number, title, text], index) => <Reveal className="process-card" delay={index * .06} key={number}><span>{number} / THE WAY WE WORK</span><h3>{title}</h3><p>{text}</p></Reveal>)}
        </div>
      </section>

      <section className="section-block about-details">
        <Reveal className="section-heading"><div><span className="eyebrow">The details we notice</span><h2>Small things.<br /><em>Big feeling.</em></h2></div><p>Light, texture and the little rituals that make a space feel like it belongs to you.</p></Reveal>
        <div className="about-details-grid">{details.map((detail, index) => {
          const product = products.find((item) => item.id === detail.id);
          return <Reveal className="about-detail-card" delay={index * .06} whileHover={{ y: -6 }} whileTap={{ scale: .99 }} key={detail.id}><Link href={`/products/${product.id}`}><div className="about-detail-image"><img src={imageUrl(product.image, 800)} alt={product.alt} loading="lazy" /><span>{detail.label}</span></div><div className="about-detail-copy"><h3>{detail.title}</h3><p>{detail.text}</p><span>Explore the piece <ArrowRight size={14} /></span></div></Link></Reveal>;
        })}</div>
      </section>

      <section className="about-image-band"><img src={imageUrl("photo-1452860606245-08befc0ff44b", 1500)} alt="Hands carefully creating an object in a workshop" loading="lazy" /><div><span className="eyebrow">Time, touch, tradition</span><h2>Good things<br />take <em>good hands.</em></h2><p>Behind every object is a person, a process and a little patience. That&apos;s the part of the story we want to bring closer.</p><Link className="button button-outline" href="/journal">Read the maker notes <ArrowRight size={17} /></Link></div></section>

      <section className="section-block values-section">
        <Reveal className="section-heading"><div><span className="eyebrow">What we hold close</span><h2>Our little<br /><em>north stars.</em></h2></div><p>Simple ideas that guide what we choose, how we share it and what we hope each piece brings to your home.</p></Reveal>
        <div className="values-grid">{values.map(({ icon: Icon, title, text }, index) => <Reveal className="value-card" delay={index * .05} key={title}><span className="value-icon"><Icon /></span><span className="value-index">0{index + 1}</span><h3>{title}</h3><p>{text}</p></Reveal>)}</div>
      </section>

      <section className="about-cta"><div><span className="eyebrow">Let a little story in</span><h2>Find the piece<br />that feels like <em>you.</em></h2></div><Link className="button button-primary" href="/collections">Explore pieces <ArrowRight /></Link></section>
    </>
  );
}
