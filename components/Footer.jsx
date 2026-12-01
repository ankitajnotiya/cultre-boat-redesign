import { ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";

const footerLinks = [
  { href: "/collections", label: "Shop all" },
  { href: "/about", label: "About Us" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link className="brand-lockup" href="/"><span className="brand-icon"><Sparkles size={20} /></span><span className="brand-copy"><strong>Cultreboat</strong><small>MADE OF MANY STORIES</small></span></Link>
          <p>Little things, made with meaning.<br />Objects to keep close and stories to keep.</p>
        </div>
        <div className="footer-column"><span className="footer-label">Explore</span>{footerLinks.map((link) => <Link href={link.href} key={link.href}>{link.label}</Link>)}</div>
        <div className="footer-column"><span className="footer-label">A note from us</span><p>Thoughtful pieces, small-batch finds and stories of the hands behind them.</p><Link className="footer-inline-link" href="/journal">Read the journal <ArrowUpRight size={15} /></Link></div>
        <div className="footer-note"><span className="footer-label">Stay a little curious</span><p>Follow along for new pieces, maker stories and slower living inspiration.</p><Link className="button button-outline" href="/journal">Read our notes <ArrowUpRight size={15} /></Link></div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Cultreboat</span><span>Made of many stories.</span><span>Designed with care</span></div>
    </footer>
  );
}
