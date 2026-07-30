export type BlogFaq = {
  question: string;
  answer: string;
};

export type BlogSection = {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
};

export type BlogPost = {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  quickAnswer: string;
  sections: BlogSection[];
  content: string;
  coverImage: string;
  coverImageAlt: string;
  publishedAt: string;
  updatedAt: string;
  authorName: string;
  readingTime: string;
  focusKeyword: string;
  seoTitle: string;
  seoDescription: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  canonicalUrl: string;
  faqs: BlogFaq[];
  relatedProductSlugs: string[];
  status: "published" | "draft";
};

const sitePath = "/blog/";

export const blogPosts: BlogPost[] = [
  {
    id: "ceylon-cinnamon-vs-cassia",
    title: "Ceylon Cinnamon vs Cassia: What Premium Buyers Should Know",
    slug: "ceylon-cinnamon-vs-cassia-premium-buyers-guide",
    category: "Education",
    excerpt:
      "A practical guide to aroma, texture, coumarin levels, and why true Ceylon cinnamon behaves differently in retail, pantry, and ingredient sourcing decisions.",
    quickAnswer:
      "Ceylon cinnamon vs cassia comes down to variety, texture, aroma, and buyer expectation. Ceylon cinnamon from Sri Lanka is usually thinner, softer, and more delicate, while cassia is typically harder, stronger, and hotter in flavor. Premium buyers choose Ceylon when they want a refined cinnamon profile and clearer origin story.",
    sections: [
      {
        id: "what-is-ceylon-cinnamon",
        heading: "What is Ceylon cinnamon?",
        paragraphs: [
          "Ceylon cinnamon is the common trade name for cinnamon made from Cinnamomum verum, a cinnamon variety closely associated with Sri Lanka. It is valued for thin bark, layered quills, and a gentle aroma that feels warm, sweet, and slightly citrus-like rather than sharp. In premium ecommerce and specialty grocery settings, Ceylon cinnamon is often positioned as the more refined cinnamon choice because its flavor is subtle enough for tea, coffee, oatmeal, desserts, spice blends, and everyday cooking.",
          "For retail buyers, the practical difference is easy to feel. A Ceylon cinnamon quill is usually made of many fine layers rolled together, so it can break more easily by hand. Powder made from Ceylon quills tends to blend smoothly into drinks and baking mixes without overwhelming other ingredients. For wholesale buyers, Ceylon cinnamon also brings a stronger origin story: Sri Lankan growing regions, skilled peeling, careful rolling, and a product format that can support both premium consumer packs and commercial ingredient programs."
        ]
      },
      {
        id: "what-is-cassia-cinnamon",
        heading: "What is cassia cinnamon?",
        paragraphs: [
          "Cassia is a different cinnamon category commonly sold around the world. It often comes in thicker, harder bark pieces with a stronger, more direct spice heat. Cassia can be useful when a buyer wants a bold cinnamon note at a lower cost, especially in heavily spiced recipes or mass-market blends where subtlety is less important. The challenge is that many shoppers see only the word cinnamon and do not realize the product may not be true Ceylon cinnamon.",
          "For premium brands, that distinction matters. If a product is marketed around gentle aroma, Sri Lankan origin, or a softer pantry ritual, cassia may not match the customer expectation. It can taste more forceful and may look very different from the delicate layered quills associated with Ceylon cinnamon. Clear product naming helps avoid confusion and builds trust before purchase."
        ]
      },
      {
        id: "main-differences",
        heading: "Main differences between Ceylon cinnamon and cassia",
        paragraphs: [
          "The difference is not just a label. Buyers can compare cinnamon by botanical type, visual form, texture, aroma, flavor, and sourcing story. Ceylon cinnamon is usually selected when a brand wants a premium, delicate product experience. Cassia is usually selected when strength, price, or broad availability is the priority."
        ],
        table: {
          headers: ["Buyer factor", "Ceylon cinnamon", "Cassia cinnamon"],
          rows: [
            ["Typical origin story", "Strongly linked with Sri Lanka", "Supplied from several global origins"],
            ["Quill texture", "Thin, layered, easier to break", "Thicker, harder, more bark-like"],
            ["Aroma", "Soft, warm, sweet, refined", "Stronger, hotter, more direct"],
            ["Best fit", "Premium retail, tea, coffee, baking, wellness-positioned pantry goods", "Bold spice blends and cost-sensitive applications"]
          ]
        }
      },
      {
        id: "appearance-and-texture",
        heading: "Appearance and texture differences",
        paragraphs: [
          "Ceylon cinnamon quills are often lighter in color and built from fine layers. When viewed from the end, a good quill may look like a compact roll of delicate bark sheets. This layered structure is one reason Ceylon cinnamon feels premium in product photography and retail packaging. It communicates craft, not just commodity spice.",
          "Cassia is usually thicker and denser. The bark may curl into one or two strong pieces rather than many fine layers. That difference can be useful for quick buyer checks, though appearance alone should not be the only quality measure. A serious buyer should also review product specification, origin details, packing format, grade, and intended use."
        ]
      },
      {
        id: "aroma-and-taste",
        heading: "Aroma and taste differences",
        paragraphs: [
          "Ceylon cinnamon is chosen for balance. It can add warmth to coffee, tea, breakfast bowls, rice dishes, fruit, bakery products, and spice blends without dominating the full recipe. This is important for premium wellness ecommerce because customers often use cinnamon daily and want a clean pantry experience rather than a harsh spice hit.",
          "Cassia tends to be stronger and more assertive. That can be attractive in some recipes, but it may not match a brand that wants elegance, gentleness, or a Sri Lankan Ceylon cinnamon story. For buyers building a premium range, the sensory profile should match the promise on the label."
        ]
      },
      {
        id: "why-premium-buyers-choose-ceylon",
        heading: "Why premium buyers choose Ceylon cinnamon",
        paragraphs: [
          "Premium buyers are not only buying flavor. They are buying confidence, presentation, and a product story that customers can understand quickly. Ceylon cinnamon supports that because it has a recognized connection to Sri Lanka, a distinctive quill structure, and a refined aroma that fits modern pantry and wellness retail. It works well in elegant pouches, jars, gift sets, tea ranges, bakery blends, and specialty ingredient catalogs.",
          "For bulk buyers, Ceylon cinnamon also allows clearer segmentation. A brand can request quills for retail packs, powder for food-service or private label, leaf oil for formulation, and feathering for tea or extraction uses. That makes it easier to build a complete cinnamon program from one origin-focused supplier."
        ]
      },
      {
        id: "how-ceynnamon-helps",
        heading: "How Ceynnamon helps retail and bulk buyers",
        paragraphs: [
          "Ceynnamon separates retail ordering from bulk quotation so buyers get the right workflow. Retail customers can shop online for Ceylon cinnamon sticks, powder, and selected products with a simple cart experience. Bulk buyers can submit an inquiry with product interest, expected quantity, packaging needs, country, and export or delivery requirements.",
          "This separation matters because bulk cinnamon supply depends on details that should be confirmed before payment. Grade, format, minimum order quantity, packing style, documentation needs, and delivery expectations all affect a quote. Ceynnamon keeps the public ecommerce experience simple while giving wholesale buyers a clearer path to discuss supply."
        ]
      }
    ],
    content:
      "Ceylon cinnamon and cassia are different buying choices. This guide explains how premium buyers compare origin, quill texture, aroma, taste, and commercial use before selecting cinnamon for retail or bulk supply.",
    coverImage: "/images/ceylon-cinnamon-spices.jpg",
    coverImageAlt: "Ceylon cinnamon sticks and powder used to compare Ceylon cinnamon vs cassia",
    publishedAt: "2026-03-18",
    updatedAt: "2026-07-30",
    authorName: "Ceynnamon Editorial Team",
    readingTime: "8 min read",
    focusKeyword: "Ceylon cinnamon vs cassia",
    seoTitle: "Ceylon Cinnamon vs Cassia: Premium Buyer Guide",
    seoDescription:
      "Understand Ceylon cinnamon vs cassia before buying. Compare origin, texture, aroma, taste, and why premium retail and bulk buyers choose Sri Lankan Ceylon cinnamon.",
    ogTitle: "Ceylon Cinnamon vs Cassia: What Premium Buyers Should Know",
    ogDescription:
      "A buyer-focused guide to the difference between true Ceylon cinnamon and cassia for retail, pantry, and wholesale sourcing decisions.",
    ogImage: "/images/ceylon-cinnamon-spices.jpg",
    canonicalUrl: `${sitePath}ceylon-cinnamon-vs-cassia-premium-buyers-guide`,
    faqs: [
      {
        question: "Is Ceylon cinnamon the same as cassia?",
        answer:
          "No. Ceylon cinnamon and cassia are different cinnamon categories. Ceylon cinnamon is associated with Cinnamomum verum and Sri Lankan origin, while cassia is usually thicker, stronger, and more common in mass-market cinnamon."
      },
      {
        question: "Which cinnamon is better for premium retail products?",
        answer:
          "Ceylon cinnamon is often preferred for premium retail because it has a delicate aroma, layered quill structure, and strong Sri Lankan origin story. The right choice still depends on product use, price target, and customer expectation."
      },
      {
        question: "Can bulk buyers request both quills and powder?",
        answer:
          "Yes. Ceynnamon supports bulk inquiries for quills, powder, cinnamon leaf oil, and cinnamon feathering. Bulk buyers should share product type, quantity, packaging needs, destination, and expected use."
      }
    ],
    relatedProductSlugs: ["ceylon-cinnamon-sticks", "ceylon-cinnamon-powder", "cinnamon-feathering"],
    status: "published"
  },
  {
    id: "how-ceylon-cinnamon-quills-are-made",
    title: "How Ceylon Cinnamon Quills Are Peeled, Rolled, and Cured",
    slug: "how-ceylon-cinnamon-quills-are-peeled-rolled-cured",
    category: "Process",
    excerpt:
      "Inside the craft behind thin, layered Sri Lankan quills, from careful bark selection to patient drying and grading.",
    quickAnswer:
      "How Ceylon cinnamon quills are made begins with selecting suitable bark, peeling it while workable, rolling thin layers by hand, and curing the quills until they stabilize. The process matters because careful peeling, drying, sorting, and packing protect the delicate aroma and layered texture that premium buyers expect.",
    sections: [
      {
        id: "bark-selection",
        heading: "Cinnamon bark selection",
        paragraphs: [
          "Ceylon cinnamon quill making starts before the bark is rolled. Growers and peelers look for cinnamon stems that are suitable for peeling, with bark that can separate cleanly and carry a warm, sweet aroma. The goal is not simply to remove bark. The goal is to protect the material so it can become thin, layered quills rather than rough pieces.",
          "For buyers, bark selection affects the final product more than many people realize. Clean bark, careful handling, and good timing help create quills with better visual appeal and more consistent aroma. When a premium retail pack is opened, the buyer notices the difference through color, structure, fragrance, and how easily the quill can be used in tea or cooking."
        ]
      },
      {
        id: "peeling-process",
        heading: "Peeling process",
        paragraphs: [
          "Peeling is a skilled step. The bark must be worked while it is still suitable for separating from the stem. Experienced hands remove and prepare the bark in fine sections, keeping the pieces clean and usable for rolling. This craft is one reason Sri Lankan Ceylon cinnamon has a distinct identity in the spice world.",
          "The peeling process also creates different material streams. The best pieces can become quills. Smaller trims and aromatic bark fragments can become feathering or be used for milling, tea blends, extraction, or other bulk ingredient needs. A responsible supplier understands how these formats differ instead of treating everything as one generic cinnamon product."
        ]
      },
      {
        id: "rolling-into-quills",
        heading: "Rolling into quills",
        paragraphs: [
          "Ceylon cinnamon quills are built by rolling and layering fine bark pieces together. The familiar quill shape is not just decorative. It helps protect aroma, creates an elegant retail presentation, and makes the cinnamon easier to portion for drinks and cooking. The fine layers are part of what separates true Ceylon cinnamon from thicker cinnamon bark formats.",
          "Quill rolling rewards patience and consistency. If the bark is handled roughly, the final form can look broken or uneven. If the layers are prepared well, the quill feels light, delicate, and premium. For ecommerce, this matters because product photography, customer unboxing, and repeat purchase confidence are all influenced by the quality of the visible quill."
        ]
      },
      {
        id: "drying-and-curing",
        heading: "Drying and curing",
        paragraphs: [
          "After rolling, quills need controlled drying and curing. This stage helps stabilize moisture and preserve the aroma. Rushing the process can reduce quality, while poor storage can dull the fragrance before the product reaches the customer. The right drying approach supports shelf performance for both retail packs and bulk cartons.",
          "Buyers should understand that curing is not a marketing flourish. It is part of turning freshly prepared bark into a stable cinnamon product. For retail, this supports a cleaner pantry experience. For wholesale, it supports packing, shipping, storage, and production planning."
        ]
      },
      {
        id: "grading-and-sorting",
        heading: "Grading and sorting",
        paragraphs: [
          "Once quills are dried, they can be sorted by format, size, appearance, and intended use. Some lots are better suited to elegant retail packs. Others may be better for food-service, milling, tea, or ingredient applications. Grading allows buyers to match cinnamon to the right product rather than overpaying for the wrong format or under-specifying a premium line.",
          "For Ceynnamon, grading is also a communication tool. Retail customers need simple product descriptions. Bulk buyers need more practical details, such as grade interest, expected quantity, packaging preference, and destination. Separating those needs keeps the buying experience clear."
        ],
        bullets: [
          "Quills are best for visible premium retail and brewing rituals.",
          "Powder is best for everyday pantry use, baking, drinks, and food-service.",
          "Feathering can suit tea, extraction, spice blends, and milling programs.",
          "Leaf oil is a separate aromatic format for qualified use cases."
        ]
      },
      {
        id: "packaging",
        heading: "Packaging for retail and bulk",
        paragraphs: [
          "Packaging protects aroma and sets buyer expectation. A small retail pouch or jar needs shelf appeal, clear naming, and practical freshness. Bulk packaging needs to protect the product during handling and transit while matching quantity, destination, and buyer workflow. The same cinnamon can require different packing decisions depending on whether it is sold to a home customer or a commercial buyer.",
          "Ceynnamon keeps these channels separate. Retail products can move through the online shop and cart. Bulk products move through inquiry and quotation because the order needs more context. This prevents a wholesale buyer from treating a complex supply request like a simple retail checkout."
        ]
      },
      {
        id: "why-process-matters",
        heading: "Why the process matters for buyers",
        paragraphs: [
          "The process behind Ceylon cinnamon quills matters because premium buyers are buying trust as much as aroma. They want cinnamon that looks elegant, smells clean, and fits the story on the product page. A weak process can create inconsistent quills, tired aroma, or confusing product formats.",
          "For B2B buyers, process knowledge also improves quoting. If a buyer knows whether they need quills, powder, feathering, or oil, the supplier can respond with more useful guidance. If the buyer can also share expected quantity, packing, market, and delivery needs, the conversation becomes faster and more professional."
        ]
      }
    ],
    content:
      "Ceylon cinnamon quills are made through skilled bark selection, peeling, rolling, drying, curing, sorting, and packing. Each step protects the delicate structure and aroma premium buyers expect.",
    coverImage: "/images/sri-lanka-cinnamon-peeling.jpg",
    coverImageAlt: "Sri Lankan cinnamon bark peeling and quill preparation",
    publishedAt: "2026-04-07",
    updatedAt: "2026-07-30",
    authorName: "Ceynnamon Editorial Team",
    readingTime: "8 min read",
    focusKeyword: "how Ceylon cinnamon quills are made",
    seoTitle: "How Ceylon Cinnamon Quills Are Made",
    seoDescription:
      "Learn how Ceylon cinnamon quills are made in Sri Lanka through bark selection, peeling, rolling, curing, grading, and careful retail or bulk packing.",
    ogTitle: "How Ceylon Cinnamon Quills Are Peeled, Rolled, and Cured",
    ogDescription:
      "A process-focused guide for buyers who want to understand true Ceylon cinnamon quill making and why careful handling matters.",
    ogImage: "/images/sri-lanka-cinnamon-peeling.jpg",
    canonicalUrl: `${sitePath}how-ceylon-cinnamon-quills-are-peeled-rolled-cured`,
    faqs: [
      {
        question: "Are Ceylon cinnamon quills rolled by hand?",
        answer:
          "Ceylon cinnamon quills are traditionally shaped through skilled hand preparation and rolling. The layered structure is part of what gives true Ceylon cinnamon its delicate look and premium buyer appeal."
      },
      {
        question: "Why does drying matter for cinnamon quills?",
        answer:
          "Drying and curing help stabilize the quills and protect aroma. Poor drying can affect shelf performance, fragrance, and the final experience for retail or bulk buyers."
      },
      {
        question: "Can cinnamon trims be useful for bulk buyers?",
        answer:
          "Yes. Clean aromatic trims, often discussed as feathering, can suit tea blends, extraction, spice grinding, and other commercial ingredient programs."
      }
    ],
    relatedProductSlugs: ["ceylon-cinnamon-sticks", "cinnamon-feathering", "ceylon-cinnamon-powder"],
    status: "published"
  },
  {
    id: "bulk-buyer-checklist-sri-lankan-cinnamon",
    title: "A Bulk Buyer Checklist for Sri Lankan Cinnamon",
    slug: "bulk-buyer-checklist-sri-lankan-cinnamon",
    category: "Bulk Supply",
    excerpt:
      "Questions to ask before placing a wholesale order, including grade, moisture, packing, traceability, and documentation.",
    quickAnswer:
      "A bulk Ceylon cinnamon supplier Sri Lanka search should lead to practical checks: product type, grade, quantity, packing, moisture expectations, traceability, delivery needs, and quotation terms. Bulk buyers should clarify these details before ordering so the supplier can recommend the right cinnamon format and avoid mismatched expectations.",
    sections: [
      {
        id: "product-type-and-grade",
        heading: "Product type and grade",
        paragraphs: [
          "The first bulk buying question is simple: what product do you actually need? Sri Lankan cinnamon can be purchased as quills, powder, feathering, leaf oil, and other related formats. Each format has a different use case. Quills support visible premium retail and brewing. Powder suits blending, baking, drinks, and private label packs. Feathering can support tea, extraction, spice milling, and food-service ingredient use. Leaf oil is a separate aromatic product that needs careful handling and clear intended use.",
          "Grade matters because buyers often use the word cinnamon too broadly. A retail brand may care deeply about appearance and quill structure, while a tea company may care more about aromatic yield and consistency. A serious supplier should help connect grade and format to the buyer's application rather than pushing one product for every use."
        ]
      },
      {
        id: "minimum-order-quantity",
        heading: "Minimum order quantity",
        paragraphs: [
          "Minimum order quantity affects price, packing, production planning, and shipping. A small brand may want samples or trial quantities before committing to a larger lot. An established importer may need carton or pallet-level planning. The right MOQ depends on product type, availability, packing requirements, and the commercial purpose of the order.",
          "Bulk buyers should be specific. Instead of asking for a general price, share an expected first order and possible monthly or quarterly demand. This helps the supplier understand whether the request is for sampling, launch planning, food-service use, private label, or ongoing import."
        ]
      },
      {
        id: "moisture-and-quality",
        heading: "Moisture and quality requirements",
        paragraphs: [
          "Moisture expectations, aroma, cleanliness, and physical condition all influence buyer satisfaction. For cinnamon quills, buyers may care about appearance, breakage, color, and structure. For powder, they may care about texture, aroma, and packing freshness. For feathering, they may care about aromatic character and suitability for tea or extraction.",
          "Ceynnamon avoids making claims such as certified, organic, lab-tested, or export-approved unless those details are confirmed for a specific lot or CMS record. That honesty is important. Premium buyers need practical quality discussion, not unsupported labels. If a buyer requires documents or tests, those should be discussed before quotation."
        ]
      },
      {
        id: "packaging-requirements",
        heading: "Packaging requirements",
        paragraphs: [
          "Packaging should match the destination and final use. Bulk cinnamon may need cartons, inner liners, food-service pouches, private label-ready packing, sample packs, or other agreed formats. Retail-focused buyers should think about shelf presentation and unboxing. Industrial or ingredient buyers should think about handling, storage, and production convenience.",
          "Poor packaging choices can damage the buying experience even when the cinnamon itself is good. A supplier needs to know if the product will be repacked, sold as-is, used in manufacturing, or blended into another product. Those details affect the quote and the recommended packing path."
        ]
      },
      {
        id: "traceability-information",
        heading: "Traceability information",
        paragraphs: [
          "Traceability helps buyers understand origin, lot handling, and repeat purchasing. For Sri Lankan Ceylon cinnamon, origin is part of the product value. Buyers should ask how the supplier identifies product lots, how packing is recorded, and what information can be shared for future reorders.",
          "Traceability does not need to be overcomplicated for every buyer. A small tea brand and a larger importer may require different levels of detail. The key is to discuss what the buyer needs before the order is confirmed."
        ]
      },
      {
        id: "export-and-delivery",
        heading: "Export and delivery discussion",
        paragraphs: [
          "International buyers should share destination country, expected delivery timeline, preferred shipping method, and any import requirements they already know. Ceynnamon's target markets include Sri Lanka, the USA, UAE, Malaysia, Australia, and New Zealand, but each buyer should still confirm their own market needs before ordering.",
          "Delivery discussions should happen before payment because freight, lead time, documents, and packing can change the quote. A clear inquiry helps the supplier respond with a more realistic path instead of a vague price."
        ]
      },
      {
        id: "payment-and-quotation",
        heading: "Payment and quotation process",
        paragraphs: [
          "Retail and bulk payments should stay separate. Retail customers can use cart and online payment for eligible products. Bulk buyers should use the request quote workflow because quantity, packing, destination, and documentation can change the commercial terms.",
          "A good bulk inquiry includes buyer name, company, email, phone or WhatsApp, country, product interest, expected quantity, packaging requirement, delivery or export requirement, and message. That gives the supplier enough context to respond professionally."
        ],
        bullets: [
          "Ask which cinnamon format is best for your application.",
          "Share realistic quantity and launch timeline.",
          "Clarify packing before requesting final price.",
          "Discuss destination and delivery expectations early.",
          "Avoid relying on unsupported claims unless documents are confirmed."
        ]
      },
      {
        id: "questions-before-ordering",
        heading: "Questions to ask before ordering",
        paragraphs: [
          "Before placing a wholesale order, ask how the product format fits your end use, what MOQ applies, what packaging is available, and what information can be provided for the lot. If you need private label, food-service packing, or repeat supply, say that early. If you need cinnamon for tea, extraction, spice blending, or retail jars, explain the use case.",
          "The best supplier conversations are specific. A short but complete inquiry saves time for both sides and reduces the risk of receiving a quote that does not match your real need."
        ]
      }
    ],
    content:
      "Bulk buyers sourcing Sri Lankan Ceylon cinnamon should compare format, grade, MOQ, quality expectations, packing, traceability, destination, and quote terms before placing a wholesale order.",
    coverImage: "/images/sri-lanka-cinnamon-bark.jpg",
    coverImageAlt: "Sri Lankan Ceylon cinnamon bark prepared for bulk sourcing",
    publishedAt: "2026-05-22",
    updatedAt: "2026-07-30",
    authorName: "Ceynnamon Editorial Team",
    readingTime: "9 min read",
    focusKeyword: "bulk Ceylon cinnamon supplier Sri Lanka",
    seoTitle: "Bulk Ceylon Cinnamon Supplier Sri Lanka Checklist",
    seoDescription:
      "Use this bulk buyer checklist before sourcing Sri Lankan Ceylon cinnamon. Compare product type, MOQ, quality, packing, traceability, delivery, and quotation details.",
    ogTitle: "A Bulk Buyer Checklist for Sri Lankan Cinnamon",
    ogDescription:
      "A practical guide for importers, tea brands, spice companies, and private-label buyers sourcing Ceylon cinnamon from Sri Lanka.",
    ogImage: "/images/sri-lanka-cinnamon-bark.jpg",
    canonicalUrl: `${sitePath}bulk-buyer-checklist-sri-lankan-cinnamon`,
    faqs: [
      {
        question: "What should I include in a bulk cinnamon inquiry?",
        answer:
          "Include buyer name, company, email, phone or WhatsApp, country, product interest, expected quantity, packaging requirement, delivery or export requirement, and any important use-case notes."
      },
      {
        question: "Can I buy bulk cinnamon through retail checkout?",
        answer:
          "No. Bulk orders should use the request quote workflow because grade, MOQ, packing, destination, and documentation needs must be discussed before payment."
      },
      {
        question: "Which Ceylon cinnamon format is best for tea brands?",
        answer:
          "Tea brands may consider quills, powder, or feathering depending on the blend style, visual preference, aromatic strength, and packing plan. The best format should be discussed during inquiry."
      }
    ],
    relatedProductSlugs: ["cinnamon-feathering", "ceylon-cinnamon-powder", "ceylon-cinnamon-sticks"],
    status: "published"
  }
];

export function getPublishedBlogPosts() {
  return blogPosts.filter((post) => post.status === "published");
}

export function getBlogPostBySlug(slug: string) {
  return getPublishedBlogPosts().find((post) => post.slug === slug) ?? null;
}

export function getRelatedBlogPosts(slug: string, limit = 2) {
  const current = getBlogPostBySlug(slug);

  return getPublishedBlogPosts()
    .filter((post) => post.slug !== slug)
    .sort((a, b) => {
      if (current && a.category === current.category && b.category !== current.category) return -1;
      if (current && b.category === current.category && a.category !== current.category) return 1;
      return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
    })
    .slice(0, limit);
}
