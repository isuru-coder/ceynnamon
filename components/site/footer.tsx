import Image from "next/image";
import Link from "next/link";
import { shopifyCollectionUrl } from "@/lib/shopify";
import { contactEmail } from "@/lib/contact";

export function Footer() {
  return (
    <footer className="house-footer">
      <div className="house-wrap">
        <div className="footer-grid">
          <div>
            <Link href="/" className="inline-block" aria-label="Ceynavera home"><Image src="/images/ceynavera-wordmark.webp" alt="Ceynavera" width={194} height={58} /></Link>
            <p className="footer-tagline">From Lankan lands, in trusted hands.</p>
            <p>True Ceylon cinnamon for retail shelves<br />and commercial supply.</p>
          </div>
          <nav aria-label="Explore Ceynavera"><h2>Explore</h2>
            <Link href="/shop">Products</Link><Link href="/about">Our story</Link><Link href="/quality-process">Quality &amp; process</Link><Link href="/blog">Journal</Link>
          </nav>
          <nav aria-label="Work with Ceynavera"><h2>Work with us</h2>
            <Link href="/bulk-supply">Bulk supply</Link><Link href="/contact">Contact</Link><a href={shopifyCollectionUrl} target="_blank" rel="noreferrer">Shopify store</a>
          </nav>
          <div className="footer-contact"><h2>Sri Lanka</h2>
            <p>No 230, Near Junior School, Yatagala,<br />Uragasmanhandiya, Karandeniya</p>
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            <a href="tel:+94765477557">+94 76 547 7557</a><a href="tel:+94717402537">+94 71 740 2537</a>
          </div>
        </div>
        <div className="footer-legal"><span>© {new Date().getFullYear()} Ceynavera. All rights reserved.</span><span>Cinnamomum verum · Product of Sri Lanka</span></div>
      </div>
    </footer>
  );
}
