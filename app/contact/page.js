import { ArrowDown, ArrowUpRight, MessageCircle, PackageCheck, Sparkles } from "lucide-react";
import Link from "next/link";
import ContactForm from "../../components/ContactForm";
import Reveal from "../../components/Reveal";
import { imageUrl } from "../data/products";

export const metadata = { title: "Contact | Cultreboat" };

const faqs = [
  { title: "Where do you ship?", text: "Shipping details can be added here once the store's confirmed delivery regions and timelines are available." },
  { title: "Are the pieces handmade?", text: "The collection is presented as craft-led and small-batch. Add verified maker and material information to individual product listings before launch." },
  { title: "Can I ask about a piece?", text: "Of course. Use the note form and share the piece you are curious about. The form is a frontend preview and will not transmit a message yet." },
];

export default function ContactPage() {
  return (
    <>
      <section className="contact-hero">
        <div><div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><span>Contact</span></div><span className="eyebrow">A good place to begin</span><h1>Say a little<br /><em>hello.</em></h1><p>A question about a piece? A thought you want to share? We&apos;re always happy to hear from you.</p><a className="text-link" href="#send-note">Write us a note <ArrowDown /></a></div>
        <div className="contact-hero-image"><img src={imageUrl("photo-1600210492486-724fe5c67fb0", 1200)} alt="A welcoming home interior with carefully chosen decor" /></div>
      </section>

      <section className="contact-content" id="send-note">
        <Reveal className="contact-intro"><span className="eyebrow">Your note, our attention</span><h2>Tell us what&apos;s<br />on your <em>mind.</em></h2><p>We&apos;ve made this little contact form to show how the page will feel. It is not connected to email or a backend yet.</p><div className="contact-promise"><span><MessageCircle /> A real person, when connected</span><span><PackageCheck /> Here to help with your order</span><span><Sparkles /> Always glad to say hello</span></div></Reveal>
        <Reveal delay={.08}><ContactForm /></Reveal>
      </section>

      <section className="faq-section">
        <Reveal className="section-heading"><div><span className="eyebrow">A few useful things</span><h2>Before you<br /><em>say hello.</em></h2></div><p>Some quick context about the shop. Add final delivery and care details once they are confirmed.</p></Reveal>
        <div className="faq-list">{faqs.map((faq, index) => <details className="faq-item" key={faq.title}><summary><span>0{index + 1}</span>{faq.title}<ArrowUpRight /></summary><p>{faq.text}</p></details>)}</div>
      </section>

      <section className="contact-cta"><span className="eyebrow">Take your time</span><h2>While you&apos;re here,<br />find something <em>lovely.</em></h2><Link className="button button-primary" href="/collections">Explore the collection <ArrowUpRight /></Link></section>
    </>
  );
}
