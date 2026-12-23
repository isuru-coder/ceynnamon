import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BookOpen, Globe2, Layers3, Leaf, MapPin, MessageCircle, Mouse, Package, ShoppingBag, Sprout } from "lucide-react";
import { ProductCard } from "@/components/commerce/product-card";
import { ProductOrbit } from "@/components/home/product-orbit";
import { ProcessJourney } from "@/components/home/process-journey";
import { SpecimenViewer } from "@/components/home/specimen-viewer";
import { ParallaxImage } from "@/components/motion/parallax-image";
import { getFeaturedStorefrontProducts } from "@/lib/commerce/products";
import { shopifyCollectionUrl } from "@/lib/shopify";
import { whatsappMessages, whatsappUrl } from "@/lib/contact";

export const metadata: Metadata = {
  title: "True Ceylon Cinnamon, Rooted in Sri Lanka",
  description: "Discover Ceynavera’s hand-rolled Ceylon cinnamon, powder and leaf oil. Grown from a Sri Lankan planting in 1995, for kitchens and trade around the world."
};

const provenance = [
  { icon: Sprout, label: "Our roots", value: "Planted in 1995" },
  { icon: Leaf, label: "Botanical variety", value: "Cinnamomum verum" },
  { icon: Package, label: "Supply", value: "Retail & wholesale" },
  { icon: Globe2, label: "Origin & export", value: "Sri Lanka to the world" }
];

export default async function Home() {
  const products = await getFeaturedStorefrontProducts();
  return (
    <>
      <section className="botanical-hero" aria-labelledby="hero-heading">
        <div className="house-wrap hero-layout">
          <div className="hero-copy">
            <p className="eyeline hero-eyeline"><span /> Sri Lankan cinnamon house</p>
            <h1 id="hero-heading">True Ceylon<br /><em>cinnamon.</em></h1>
            <p className="hero-description">Hand-rolled quills, fragrant powder and aromatic leaf oil from Sri Lanka. Rooted in our first cinnamon planting in 1995.</p>
            <div className="hero-actions"><Link className="house-button brass" href="#products">Explore the collection</Link>
              <Link className="house-button glass" href="/bulk-supply">Request a trade sample</Link></div>
          </div>
          <SpecimenViewer />
        </div>
        <div className="house-wrap hero-baseline"><a href="#collection"><Mouse size={16} strokeWidth={1.4} /> Scroll to discover</a><span><MapPin size={14} strokeWidth={1.5} /> Southern Sri Lanka</span></div>
      </section>

      <section className="origin-strip" aria-label="Ceynavera at a glance">
        <dl className="house-wrap origin-facts">{provenance.map(({icon: Icon, label, value}) =>
          <div key={label}><Icon size={23} strokeWidth={1.25} aria-hidden="true" /><div><dt>{label}</dt><dd>{value}</dd></div></div>
        )}</dl>
      </section>

      <section id="collection" className="house-wrap chapter split-chapter">
        <div className="chapter-copy">
          <p className="eyeline"><Layers3 /> The Ceylon quill</p>
          <h2>A reputation in<br /><em>every layer.</em></h2>
          <p>Look at the cut end of a Ceylon cinnamon stick. Fine pieces of inner bark curl together into one delicate quill. Steep it in tea and its warm fragrance opens slowly.</p>
          <dl className="spec-list"><div><dt>Botanical name</dt><dd><i>Cinnamomum verum</i></dd></div><div><dt>Origin</dt><dd>Southern Sri Lanka</dd></div><div><dt>Structure</dt><dd>Thin, nested layers of inner bark</dd></div></dl>
          <Link className="text-action" href="/quality-process">Discover the craft</Link>
        </div>
        <ProductOrbit />
      </section>

      <section id="products" className="range-section">
        <div className="house-wrap chapter">
          <div className="chapter-heading"><div><p className="eyeline"><ShoppingBag /> The collection</p><h2>Four expressions.<br /><em>One origin.</em></h2></div>
            <div><p>Quills for steeping, powder for the pantry, leaf oil for aromatic blends and a carton made for gifting.</p>
              <a className="text-action" href={shopifyCollectionUrl} target="_blank" rel="noreferrer">Shop the collection on Shopify</a></div>
          </div>
          <div className="portfolio-grid">{products.map(product => <ProductCard key={product.slug} product={product} />)}</div>
        </div>
      </section>

      <section className="craft-chapter">
        <div className="house-wrap chapter split-chapter">
          <ParallaxImage src="/images/ceynavera-craft-process.png" alt="Illustration of a peeler shaping Sri Lankan cinnamon bark by hand" className="craft-image" sizes="(min-width: 850px) 52vw, 100vw" imagePosition="42% center"><span className="photo-credit">Illustrative process image</span></ParallaxImage>
          <div className="chapter-copy"><p className="eyeline"><Layers3 /> The craft</p><h2>A quill, built<br /><em>by hand.</em></h2>
            <p>Skilled peelers scrape each stem, lift its fine inner bark and nest the strips together. The long quills are air-dried, hand-finished and graded before packing.</p>
            <dl className="craft-facts"><div><dt>42 inches</dt><dd>Traditional quill length before retail cutting</dd></div><div><dt>6–10 days</dt><dd>Final air-drying guidance for processors</dd></div></dl>
            <Link href="#process" className="text-action">Follow the harvest</Link>
          </div>
        </div>
      </section>

      <section id="process" className="house-wrap chapter">
        <div className="chapter-heading"><div><p className="eyeline"><Sprout /> From plantation to pack</p><h2>One harvest.<br /><em>Two journeys.</em></h2></div>
          <p>The bark becomes a quill. Leaves and shoots take a second route through steam distillation. Explore what happens at each stage.</p>
        </div>
        <ProcessJourney />
      </section>

      <section className="oil-chapter">
        <div className="house-wrap chapter split-chapter">
          <div className="chapter-copy"><p className="eyeline"><Leaf /> Cinnamon leaf oil</p><h2>The aroma<br /><em>in the leaf.</em></h2>
            <p>Steam carries the aromatic compounds from cinnamon leaves. As the vapour cools, the oil separates from the water. Our leaf oil comes in amber glass for aromatic blends and formulation samples.</p>
            <Link href="/shop/ceylon-cinnamon-leaf-oil" className="text-action">Explore leaf oil</Link>
          </div>
          <figure className="chapter-photo oil-photo"><Image src="/images/ceynavera-leaf-oil.png" alt="Ceynavera cinnamon leaf oil bottles with protective cartons and fresh cinnamon leaves" fill sizes="(min-width: 850px) 54vw, 100vw" /></figure>
        </div>
      </section>

      <section className="house-wrap chapter split-chapter story-chapter">
        <figure className="chapter-photo story-photo"><Image src="/images/ceynavera-plantation-story.png" alt="Illustration of a planter walking through a Sri Lankan cinnamon plantation" fill sizes="(min-width: 850px) 52vw, 100vw" /><figcaption className="photo-credit">Illustrative plantation image</figcaption></figure>
        <div className="chapter-copy"><p className="eyeline"><BookOpen /> Our journey · Since 1995</p><h2>It started with<br /><em>a few acres.</em></h2>
          <p>In 1995, Mr. T. H. Somaratne planted cinnamon in his village in southern Sri Lanka. Local buyers returned for his quills, leaves and cinnamon wood. Those relationships took the family business into export markets.</p>
          <Link href="/about" className="text-action">Read our story</Link>
        </div>
      </section>

      <section className="buyer-chapter">
        <div className="house-wrap buyer-grid">
          <div><p className="eyeline"><ShoppingBag /> For your kitchen</p><h2>Find your cinnamon.</h2><p>Explore retail packs, pantry tins, leaf oil and gift cartons in our Shopify store.</p><div className="flex flex-wrap gap-3"><a className="house-button brass" href={shopifyCollectionUrl} target="_blank" rel="noreferrer">Shop retail</a><a className="house-button glass" href={whatsappUrl(whatsappMessages.retail)} target="_blank" rel="noreferrer"><MessageCircle size={16} className="mr-2 inline" />WhatsApp retail</a></div></div>
          <div><p className="eyeline"><Globe2 /> For your business</p><h2>Start with a sample.</h2><p>Share your destination, preferred format, quantity and documentation needs with our trade team.</p><div className="flex flex-wrap gap-3"><Link className="house-button glass" href="/bulk-supply">Request a trade sample</Link><a className="house-button brass" href={whatsappUrl(whatsappMessages.business)} target="_blank" rel="noreferrer"><MessageCircle size={16} className="mr-2 inline" />WhatsApp business</a></div></div>
        </div>
      </section>
    </>
  );
}
