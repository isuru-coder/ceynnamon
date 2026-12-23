"use client";

import Image from "next/image";
import { Minus, Plus, Droplets } from "lucide-react";
import { useId, useState } from "react";

const steps = [
  { title: "Harvest", copy: "Mature stems are selected and the side branches and leaves are removed before processing.", image: "/images/ceynavera-plantation-story.png", caption: "The cinnamon planting", alt: "Illustrative view of cinnamon growing in southern Sri Lanka" },
  { title: "Scrape & loosen", copy: "The outer bark is scraped away. Rubbing the stem helps release the thin, fragrant inner bark from the wood.", image: "/images/sri-lanka-cinnamon-bark.jpg", caption: "Preparing the cinnamon stem", alt: "Cinnamon stems and strips of loosened bark" },
  { title: "Peel & layer", copy: "Skilled peelers lift strips of inner bark and nest the delicate pieces together into a long, many-layered quill.", image: "/images/ceynavera-craft-process.png", caption: "Building a layered quill", alt: "Illustrative view of a peeler working on cinnamon quills" },
  { title: "Air dry", copy: "The quills are rolled and air-dried until stable, aromatic and ready for grading.", image: "/images/ceylon-cinnamon-peels.jpg", caption: "Harvested bark and quills", alt: "Cinnamon bark and rolled quills laid out after peeling" },
  { title: "Grade & pack", copy: "Finished quills are graded, cut and checked before packing for retail or to the buyer’s specifications.", image: "/images/ceynavera-heritage-pouches.png", caption: "Ready for the shelf", alt: "Ceynavera retail packs with a window showing the finished quills" }
];

export function ProcessJourney() {
  const id = useId();
  const [selected, setSelected] = useState<number | null>(0);
  const [photo, setPhoto] = useState(0);
  const current = steps[photo];

  return (
    <div className="process-journey">
      <div className="journey-layout">
        <figure className="journey-image"><Image key={current.image} src={current.image} alt={current.alt} fill sizes="(min-width: 800px) 48vw, 100vw" />
          <figcaption>{current.caption}{current.alt.startsWith("Illustrative") && <small>Illustration</small>}</figcaption>
        </figure>
        <div className="journey-steps">
          {steps.map((step, index) => <div className="journey-step" key={step.title}>
            <h3><button type="button" aria-expanded={selected === index} aria-controls={`${id}-step-${index}`}
              onClick={() => { setPhoto(index); setSelected(selected === index ? null : index); }}>
              <span className="step-number">0{index + 1}</span>{step.title}{selected === index ? <Minus /> : <Plus />}
            </button></h3>
            <p id={`${id}-step-${index}`} hidden={selected !== index}>{step.copy}</p>
          </div>)}
        </div>
      </div>
      <aside className="oil-path"><Droplets size={23} strokeWidth={1.5} /><div><h3>From leaf to oil</h3><p>Leaves and shoots set aside during harvest can be steam-distilled. Cooling the fragrant vapour allows the leaf oil to separate from the water.</p></div></aside>
    </div>
  );
}
