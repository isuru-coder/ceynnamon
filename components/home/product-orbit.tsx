"use client";

import Image from "next/image";
import { Focus, Scan } from "lucide-react";
import { useState, type PointerEvent } from "react";

export function ProductOrbit() {
  const [detail, setDetail] = useState(false);
  function tiltPack(event: PointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    card.style.setProperty("--tilt-x", `${(0.5 - (event.clientY - bounds.top) / bounds.height) * 6}deg`);
    card.style.setProperty("--tilt-y", `${((event.clientX - bounds.left) / bounds.width - 0.5) * 8}deg`);
  }

  return (
    <figure className="pack-study" onPointerMove={tiltPack} onPointerLeave={event => {
      event.currentTarget.style.removeProperty("--tilt-x");
      event.currentTarget.style.removeProperty("--tilt-y");
    }}>
      <div className="pack-photo" data-detail={detail}>
        <Image src="/images/ceynavera-carton-study.webp" alt="Ceynavera gift carton with hand-rolled quills visible through its window" fill sizes="(min-width: 850px) 50vw, 100vw" />
      </div>
      <figcaption><span>Signature gift carton <small>50 g Â· Ceylon cinnamon sticks</small></span>
        <button type="button" className="scene-button" aria-pressed={detail} onClick={() => setDetail(!detail)}>
          {detail ? <Scan /> : <Focus />}{detail ? "Full pack" : "Inspect window"}
        </button>
      </figcaption>
    </figure>
  );
}
