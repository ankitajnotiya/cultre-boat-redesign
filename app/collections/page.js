import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import CollectionCatalog from "../../components/CollectionCatalog";
import Reveal from "../../components/Reveal";
import { categories, products, imageUrl } from "../data/products";

export const metadata = { title: "Shop all pieces | Cultreboat" };

export default async function CollectionsPage({ searchParams }) {
  const params = await searchParams;
  const initialCategory = categories.includes(params?.category) ? params.category : "All pieces";
  const initialSearch = typeof params?.search === "string" ? params.search : "";

  return (
    <>
      <section className="collection-hero">
        <div className="collection-hero-copy">
          <div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><span>Shop all</span></div>
          <span className="eyebrow">The Cultreboat collection</span>
          <h1>Little things,<br /><em>made with meaning.</em></h1>
          <p>Handmade pieces for the way you live now. Each one chosen to bring a little more story to your everyday.</p>
          <a className="text-link" href="#all-pieces">Find your something <ArrowDown /></a>
        </div>
        <div className="collection-hero-image"><img src={imageUrl("photo-1616486338812-3dadae4b4ace", 1300)} alt="Thoughtfully collected homewares in a relaxed living room" /><span>THE SLOW-MADE EDIT · 01</span></div>
      </section>
      <section className="collection-intro"><span className="eyebrow">Objects with a little more to them</span><p>Considered materials. Human hands. Everyday pieces with their own story to tell.</p><span>COLLECTED, NOT MASS-MADE</span></section>
      <section className="collection-products section-block" id="all-pieces">
        <Reveal className="section-heading collection-heading"><div><span className="eyebrow">Find something to keep</span><h2>Shop the pieces.</h2></div><p>Thoughtful objects to bring into your everyday. Take your time—there&apos;s no rush.</p></Reveal>
        <CollectionCatalog products={products} categories={categories} initialCategory={initialCategory} initialSearch={initialSearch} />
      </section>
      <section className="collection-maker">
        <Reveal className="collection-maker-image"><img src={imageUrl("photo-1452860606245-08befc0ff44b", 1000)} alt="A maker carefully shaping a handmade object" loading="lazy" /></Reveal>
        <Reveal className="collection-maker-copy" delay={.08}><span className="eyebrow">A little more than an object</span><h2>Good things take<br /><em>good hands.</em></h2><p>We look for thoughtful details, pieces with character and the people behind them. Each find is chosen to bring a little more story to your everyday.</p><div className="maker-points"><span>Made with care</span><span>Chosen thoughtfully</span><span>Kept close</span></div><Link className="text-link" href="/about">Our story <ArrowUpRight /></Link></Reveal>
      </section>
      <section className="collection-bottom">
        <Reveal><span className="eyebrow">Not just an object</span><h2>A little story<br />for your <em>everyday.</em></h2><p>Meet the makers, thoughts and traditions behind the things we choose to bring home.</p><Link className="button button-outline" href="/about">Get to know us <ArrowRight size={17} /></Link></Reveal>
      </section>
    </>
  );
}
