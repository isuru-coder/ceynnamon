"use client";

import Image from "next/image";
import { Box, LoaderCircle, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";

type View = "still" | "loading" | "model" | "error";

export function SpecimenViewer() {
  const [view, setView] = useState<View>("still");
  const [ready, setReady] = useState(false);
  const model = useRef<HTMLElement>(null);
  const art = useRef<HTMLDivElement>(null);
  const open = view === "loading" || view === "model";

  useEffect(() => {
    if (!open) return;
    let active = true;
    const element = model.current;
    const onLoad = () => { if (active) setView("model"); };
    const onError = () => { if (active) setView("error"); };
    element?.addEventListener("load", onLoad);
    element?.addEventListener("error", onError);
    import("@google/model-viewer").then(() => {
      if (active) setReady(true);
    }).catch(onError);
    const timeout = window.setTimeout(() => {
      if (active) setView(current => current === "loading" ? "error" : current);
    }, 30000);
    return () => {
      active = false;
      window.clearTimeout(timeout);
      element?.removeEventListener("load", onLoad);
      element?.removeEventListener("error", onError);
    };
  }, [open]);

  function tilt(event: PointerEvent<HTMLDivElement>) {
    if (open || event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    if (art.current) art.current.style.transform = `perspective(950px) rotateX(${-y * 6}deg) rotateY(${x * 9}deg) translate3d(${x * 9}px,${y * 6}px,0)`;
  }

  return (
    <div className="specimen-stage" onPointerMove={tilt} onPointerLeave={() => art.current?.style.removeProperty("transform")}>
      <div className={view === "model" ? "specimen-art is-hidden" : "specimen-art"} ref={art}>
        <Image src="/images/cinnamon-specimen.webp" alt="Three cinnamon quills with fine copper-coloured bark layers and a sprig of cinnamon leaves" fill priority sizes="(min-width: 850px) 57vw, 100vw" />
      </div>
      {open && (
        <model-viewer
          ref={model}
          className="quill-model"
          src={ready ? "/models/ceylon-quills.glb" : undefined}
          alt="Three-dimensional study of Ceylon cinnamon quills. Drag or use the arrow keys to rotate."
          camera-controls=""
          disable-pan=""
          touch-action="pan-y"
          interaction-prompt="none"
          camera-orbit="-24deg 78deg 102%"
          camera-target="-0.0017m -0.0022m -0.0027m"
          field-of-view="28deg"
          exposure="1.08"
          environment-image="neutral"
          style={{ opacity: view === "model" ? 1 : 0 }}
        />
      )}
      <div className="specimen-controls">
        <span className="specimen-readout" role="status">
          {view === "error" ? "3D unavailable on this device" : view === "model" ? "Drag or use arrow keys to rotate" : view === "loading" ? "Loading the quills…" : "Cinnamomum verum"}
        </span>
        <button className="scene-button" type="button" aria-pressed={open}
          onClick={() => { setReady(false); setView(open ? "still" : "loading"); }}>
          {view === "loading" ? <LoaderCircle className="model-spinner" /> : open ? <X /> : <Box />}
          {open ? "Close 3D" : view === "error" ? "Retry 3D" : "View in 3D"}
        </button>
      </div>
    </div>
  );
}
