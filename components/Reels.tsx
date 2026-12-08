"use client";
import { useEffect, useRef } from "react";

export function Reels() {
  const row = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const vs = Array.from(row.current?.querySelectorAll("video") ?? []);
    const on = (v: HTMLVideoElement) => { const p = v.play(); if (p && p.catch) p.catch(() => {}); };
    if (!("IntersectionObserver" in window)) { vs.forEach(on); return; }
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) on(e.target as HTMLVideoElement); else (e.target as HTMLVideoElement).pause(); }), { threshold: 0.35 });
    vs.forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, []);
  function scroll(d: number) { const r = row.current; if (!r) return; const c = r.querySelector(".pcv-c") as HTMLElement | null; r.scrollBy({ left: d * ((c?.offsetWidth ?? 220) + 12), behavior: "smooth" }); }
  return (
    <section className="pcv" id="pcz-reels">
      <div className="pcv-h"><h2>Vu sur les réseaux</h2><p>Regardez-les essayer leur peignoir Princesse Cosy.</p></div>
      <div className="pcv-st">
        <div className="pcv-nav"><button type="button" aria-label="Vidéos précédentes" onClick={() => scroll(-1)}>‹</button><button type="button" aria-label="Vidéos suivantes" onClick={() => scroll(1)}>›</button></div>
        <div className="pcv-row" ref={row}>
          {[0, 1, 2, 3].map((i) => (
            <article className="pcv-c" key={i}><video muted loop playsInline preload="metadata" src={`/video/reel-${i}.mp4#t=0.001`} aria-label={`Peignoir Princesse Cosy porté, vidéo ${i + 1}`} /></article>
          ))}
        </div>
      </div>
    </section>
  );
}
