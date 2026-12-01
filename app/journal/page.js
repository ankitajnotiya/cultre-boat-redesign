import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Reveal from "../../components/Reveal";
import { imageUrl } from "../data/products";

export const metadata = { title: "Journal | Cultreboat" };

const journalStories = [
  { id: "making-slowly", category: "MAKING NOTES", title: "The beauty of things made slowly", image: "photo-1452860606245-08befc0ff44b", alt: "Creative hands working carefully at a studio table", excerpt: "There is a different kind of feeling in an object that took time. A thumbprint in the clay, a slightly uneven edge, a weave that catches the light. These small things are not imperfections to hide—they are the proof that a person was here.", date: "A note on craft" },
  { id: "living-with", category: "LIVING WITH", title: "A home that feels like your own", image: "photo-1616486338812-3dadae4b4ace", alt: "A personal, calm living space with collected objects", excerpt: "A home does not come together all at once. It gathers slowly: a bowl picked up on a trip, a lamp that makes evenings softer, the throw that always ends up on the same chair. The things we keep close become part of our own story.", date: "A note on home" },
  { id: "objects-stories", category: "COLLECTED THOUGHTS", title: "A few objects, a thousand stories", image: "photo-1578500494198-246f612d3b3d", alt: "Handmade vase standing on a shelf in a softly lit home", excerpt: "Objects have a way of holding more than their shape. They remind us of the hands that made them, the place we found them and the everyday moment when they became ours. That is what makes a small thing feel like a meaningful one.", date: "A note on keeping" },
];

export default function JournalPage() {
  return (
    <>
      <section className="journal-hero">
        <div className="journal-hero-copy"><div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><span>Journal</span></div><span className="eyebrow">Notes from the slow side</span><h1>Stories worth<br /><em>staying for.</em></h1><p>Thoughts on making, living with and keeping the little things that mean a lot.</p><a className="text-link" href="#journal-notes">Read a little <ArrowDown /></a></div>
        <div className="journal-hero-photo"><img src={imageUrl(journalStories[0].image, 1100)} alt={journalStories[0].alt} /></div>
      </section>

      <section className="journal-feature"><span className="eyebrow">A slow-made thought</span><p>“Sometimes it&apos;s the little things that make a place feel like yours.”</p><span>— A note from Cultreboat</span></section>

      <section className="section-block journal-list" id="journal-notes">
        <Reveal className="section-heading"><div><span className="eyebrow">The journal</span><h2>Small stories,<br /><em>kept close.</em></h2></div><p>Little notes about thoughtful making, lived-in spaces and the stories our favourite objects carry.</p></Reveal>
        <div className="journal-story-list">
          {journalStories.map((story, index) => <Reveal className="journal-story" delay={index * .06} id={story.id} key={story.id}><div className="journal-story-image"><img src={imageUrl(story.image, 900)} alt={story.alt} loading="lazy" /><span>0{index + 1}</span></div><div className="journal-story-copy"><span className="eyebrow">{story.category} · {story.date}</span><h3>{story.title}</h3><p>{story.excerpt}</p><Link className="text-link" href="/collections">Discover pieces for home <ArrowUpRight /></Link></div></Reveal>)}
        </div>
      </section>

      <section className="journal-invite"><div><span className="eyebrow">The things we keep</span><h2>Every object has<br />a <em>story to tell.</em></h2><p>We&apos;ll keep sharing the ideas and details that make us look a little closer.</p></div><img src={imageUrl("photo-1578749556568-bc2c40e68b61", 1000)} alt="Handmade ceramic objects with natural glazes" loading="lazy" /></section>

      <section className="journal-cta"><span className="eyebrow">Found something you love?</span><h2>Let it become<br />part of <em>your story.</em></h2><Link className="button button-primary" href="/collections">Explore the pieces <ArrowRight /></Link></section>
    </>
  );
}
