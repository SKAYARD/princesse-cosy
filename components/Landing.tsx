"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useCart } from "@/lib/cart-store";
import { BUNDLE_DISCOUNT, GALLERY_EXTRA, GIFTS, POWERBANK_PRICE, ROBE_PRICE, ROBES, euros, type RobeId } from "@/lib/catalog";
import { getContent } from "@/lib/content";
import { useLang } from "@/lib/lang-context";
import { img, robeName } from "@/lib/i18n";
import { Header } from "./Header";
import { Reels } from "./Reels";
import { Reviews } from "./Reviews";
import { track } from "./Track";

const GALLERY_EXTRA_I18N: Record<string, string[]> = {
  es: ["El calor al alcance de la mano", "Cómo te llega el calor", "Contenido de la caja"],
  it: ["Il calore a portata di mano", "Come ti arriva il calore", "Contenuto della scatola"],
  de: ["Wärme auf Knopfdruck", "So erreicht dich die Wärme", "Inhalt der Box"],
  en: ["Warmth at your fingertips", "How the heat reaches you", "What's in the box"],
};

function tot(n: number) { return n * ROBE_PRICE - (BUNDLE_DISCOUNT[n] ?? 0); }
function z(x: number) { return (x < 10 ? "0" : "") + x; }

export function Landing() {
  const { addSelection } = useCart();
  const { lang, t } = useLang();
  const { COUNTDOWN_LABEL, FAQ, REVIEW_STATS, STEPS } = getContent(lang);
  const rn = (id: string) => robeName(id, lang);
  const GALLERY = useMemo(() => [...ROBES.map((r) => ({ src: img(r.image, lang), label: robeName(r.id, lang), robe: r.id as RobeId | null })), ...GALLERY_EXTRA.map((g, i) => ({ src: img(g.image, lang), label: GALLERY_EXTRA_I18N[lang]?.[i] ?? g.label, robe: null as RobeId | null }))], [lang]);
  const [q, setQ] = useState(1);
  const [mods, setMods] = useState<number[]>([0]);
  const [pbs, setPbs] = useState<boolean[]>([false]);
  const [idx, setIdx] = useState(0);
  const [lb, setLb] = useState<string | null>(null);
  const [stick, setStick] = useState(false);
  const [cd, setCd] = useState<{ d: string; h: string; m: string; s: string } | null>(null);
  const [stepIdx, setStepIdx] = useState(0);
  const car = useRef<HTMLDivElement>(null);
  const addBtn = useRef<HTMLButtonElement>(null);
  const steps = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);

  const nb = pbs.filter(Boolean).length;
  const total = tot(q) + POWERBANK_PRICE * nb;
  const unlocked = 1 + (q >= 2 ? 1 : 0) + (q >= 3 ? 1 : 0);
  const names = useMemo(() => { const n: string[] = []; mods.forEach((k) => { if (!n.includes(rn(ROBES[k].id))) n.push(rn(ROBES[k].id)); }); return n; }, [mods, lang]); // eslint-disable-line react-hooks/exhaustive-deps

  // Compte à rebours : cycle de 30 jours (base 1er janvier 2026 UTC), identique à Princess Comfort.
  useEffect(() => {
    const tick = () => {
      const n = Date.now(), P = 30 * 864e5, B = Date.UTC(2026, 0, 1);
      const e = B + Math.ceil((n - B + 1) / P) * P;
      const d = Math.floor((e - n) / 1000);
      setCd({ d: z(Math.floor(d / 86400)), h: z(Math.floor((d % 86400) / 3600)), m: z(Math.floor((d % 3600) / 60)), s: z(d % 60) });
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);

  // Barre collante quand le bouton principal sort de l'écran
  useEffect(() => {
    const el = addBtn.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver((e) => setStick(!e[0].isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Carrousel
  function go(n: number) {
    const c = car.current; if (!c) return;
    const k = c.children.length; n = (n + k) % k;
    const el = c.children[n] as HTMLElement;
    c.scrollTo({ left: el.offsetLeft - c.offsetLeft, behavior: "smooth" });
  }
  function onScroll() { const c = car.current; if (!c) return; setIdx(Math.round(c.scrollLeft / Math.max(1, c.clientWidth))); }
  function showRobe(id: RobeId) { const i = GALLERY.findIndex((g) => g.robe === id); if (i >= 0) go(i); }

  // Pager des étapes (mobile)
  function onStepsScroll() {
    const st = steps.current; if (!st) return;
    const cards = Array.from(st.children) as HTMLElement[];
    const x = st.scrollLeft; let best = 0, bd = 1e9;
    cards.forEach((c, k) => { const d = Math.abs(c.offsetLeft - cards[0].offsetLeft - x); if (d < bd) { bd = d; best = k; } });
    const can = st.scrollWidth - st.clientWidth; if (can > 4 && x >= can - 4) best = cards.length - 1;
    setStepIdx(best);
  }
  function goStep(k: number) { const st = steps.current; if (!st) return; const cards = Array.from(st.children) as HTMLElement[]; st.scrollTo({ left: cards[k].offsetLeft - cards[0].offsetLeft, behavior: "smooth" }); }

  function setBundle(nq: number) {
    if (nq === q) return;
    const allOn = nb === q;
    const m = [...mods]; while (m.length < nq) m.push(m[0]); m.length = nq;
    const p = [...pbs]; while (p.length < nq) p.push(allOn); p.length = nq;
    setQ(nq); setMods(m); setPbs(p);
  }
  function add() { track("add_to_cart", total); addSelection(mods.map((k) => ROBES[k].id), nb); }

  const per = (n: number) => euros(Math.round(tot(n) / n)) + " " + t.perRobe;

  return (
    <div className="pcz" id="pcz-top">
      {cd && (
        <div className="cd" id="pcz-cd" role="timer"><span>{COUNTDOWN_LABEL}</span><span className="bx"><b><span>{cd.d}</span><small>{t.days}</small></b>:<b><span>{cd.h}</span><small>{t.hours}</small></b>:<b><span>{cd.m}</span><small>{t.min}</small></b>:<b><span>{cd.s}</span><small>{t.sec}</small></b></span></div>
      )}
      <Header landing lang={lang} />

      <div className="top">
        <div className="gal">
          <div className="carw">
            <span className="badge60">{t.badge60}</span>
            <div className="car" id="pcz-car" ref={car} onScroll={onScroll} style={{ cursor: "zoom-in" }} onClick={(e) => { const i = (e.target as HTMLElement).closest("img"); if (i) setLb(i.getAttribute("src")); }}>
              {GALLERY.map((g, i) => (
                <div key={g.src}><img src={g.src} alt={g.label} loading={i === 0 ? "eager" : "lazy"} /></div>
              ))}
            </div>
            <button type="button" className="arr pv" aria-label={t.prevImage} onClick={() => go(idx - 1)}>‹</button>
            <button type="button" className="arr nx" aria-label={t.nextImage} onClick={() => go(idx + 1)}>›</button>
            <span className="cnt">{idx + 1} / {GALLERY.length}</span>
            <div className="pcm-zh"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5M11 8v6M8 11h6" /></svg> {t.tapZoom}</div>
          </div>
          <div className="ths">
            {GALLERY.map((g, i) => (
              <button type="button" key={g.src} className={i === idx ? "on" : ""} onClick={() => go(i)}><img src={g.src} alt={g.label} loading="lazy" /><span>{g.label}</span></button>
            ))}
          </div>
        </div>

        <div className="buy">
          <a href="#pcz-avis" className="rate"><span className="stars">★★★★★</span> {REVIEW_STATS.avg} · {REVIEW_STATS.total} {t.reviewsWord}</a>
          <h1>{t.h1}</h1>
          <div className="pr"><span className="now">{euros(ROBE_PRICE)}</span></div>
          <div className="chips"><span>{t.chip1}</span><span>{t.chip2}</span><span>{t.chip3}</span></div>

          <div className="lbl">{t.chooseBundle}</div>
          <div id="pcz-bundles">
            {[1, 2, 3].map((n) => (
              <div className={`bdl${q === n ? " on" : ""}`} key={n} data-q={n}>
                <button type="button" className="opt" aria-pressed={q === n} onClick={() => setBundle(n)}>
                  {n === 2 && <span className="tag">{t.favorite}</span>}
                  {n === 3 && <span className="tag">{t.bestPrice}</span>}
                  <span className="row">
                    <span>
                      <strong>{n === 1 ? t.bundle1 : n === 2 ? t.bundle2 : t.bundle3}</strong>
                      <small>{n === 1 ? t.freeShipping : n === 2 ? per(2) + " · " + t.plusMask : per(3) + " · " + t.plusMaskSocks}</small>
                    </span>
                    <span className="amt">{euros(tot(n))}{n > 1 && <s>{euros(n * ROBE_PRICE)}</s>}</span>
                  </span>
                </button>
                <div className="bb">
                  {q === n && mods.map((mk, i) => (
                    <div className="pick" key={i}>
                      <div className="pkh"><span>{q > 1 ? `${t.robeN} ${i + 1}` : t.yourRobe}</span><b>{rn(ROBES[mk].id)}</b></div>
                      <div className="sw">
                        {ROBES.map((r, k) => (
                          <button type="button" key={r.id} className={`swb${mk === k ? " on" : ""}`} title={rn(r.id)} aria-label={rn(r.id)} onClick={() => { const m = [...mods]; m[i] = k; setMods(m); showRobe(r.id); }}><img src={r.thumb} alt="" /></button>
                        ))}
                      </div>
                      {q > 1 && (
                        <button type="button" className="pbr" aria-pressed={pbs[i]} onClick={() => { const p = [...pbs]; p[i] = !p[i]; setPbs(p); }}><i>✓</i><span>{t.addBatteryTo} {i + 1}</span><b>+{euros(POWERBANK_PRICE)}</b></button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="lbl">{t.addBattery}</div>
          <div className="pbg">
            <button type="button" className="pbc" aria-pressed={nb === 0} onClick={() => setPbs(mods.map(() => false))}><span className="im"><img src={ROBES[0].thumb} alt="" /></span><strong>{t.robeAlone}</strong><span>{t.heatsPlugged}</span><b>{t.included}</b></button>
            <button type="button" className="pbc" aria-pressed={nb === q} onClick={() => setPbs(mods.map(() => true))}><span className="tag">{t.mostChosen}</span><span className="im"><img src={ROBES[0].thumb} alt="" />+<img src="/img/batterie-sm.webp" alt="" /></span><strong>{t.withBattery}</strong><span className="hl">{t.heatedEverywhere}</span><span>{t.noPlug}</span><b>+{euros(POWERBANK_PRICE)}</b></button>
          </div>

          <div className="gf">
            <div className="gh"><span>{t.gifts}</span><span>{t.unlockedOf(unlocked)}</span></div>
            <div className="pg"><i style={{ width: `${Math.round((unlocked / 3) * 100)}%` }} /></div>
            <div className="gifts">
              <div className="on"><span className="gi fr">👑<span>{t.offered}</span></span>{t.freeShipping}<small>{t.unlocked}</small></div>
              <div className={q >= 2 ? "on" : ""}><span className="gi"><img src={GIFTS.mask.image} alt="" /></span>{t.giftMask}<small>{q >= 2 ? t.unlocked : t.from2}</small></div>
              <div className={q >= 3 ? "on" : ""}><span className="gi"><img src={GIFTS.socks.image} alt="" /></span>{t.giftSocks}<small>{q >= 3 ? t.unlocked : t.from3}</small></div>
            </div>
          </div>

          <button type="button" className="btn" id="pcz-add" ref={addBtn} onClick={add}>{t.addToCart} — {euros(total)}</button>
          <p className="note">{t.shipNote}</p>
          <p className="trust">{t.trust}</p>
        </div>
      </div>

      <Reels />

      <section className="dk"><div className="wrap ctr">
        <span className="eyebrow">{t.howEyebrow}</span>
        <h2>{t.howTitle[0]}<br />{t.howTitle[1]}</h2>
        <p className="sub">{t.howSub}</p>
        <div className="steps" ref={steps} onScroll={onStepsScroll}>
          {STEPS.map((s) => (
            <div className="step" key={s.kicker}>
              <img src={s.image} alt={s.title} loading="lazy" />
              <div className="tx"><span className="n">{s.kicker}</span><h3>{s.title}</h3><p>{s.text}</p></div>
            </div>
          ))}
        </div>
        <div className="pcs-pg">
          <div className="pcs-bar"><i style={{ width: `${((stepIdx + 1) / STEPS.length) * 100}%` }} /></div>
          <div className="pcs-dots">{STEPS.map((_, k) => <button type="button" key={k} className={k === stepIdx ? "on" : ""} aria-label={`${t.step} ${k + 1}`} onClick={() => goStep(k)}>{k + 1}</button>)}</div>
        </div>
      </div></section>

      <section className="dk"><div className="wrap"><div className="heat">
        <span className="eyebrow">{t.heatEyebrow}</span>
        <h2>{t.heatTitle[0]}<br />{t.heatTitle[1]}</h2>
        <img src="/img/chaleur.webp" alt={t.heatAlt} loading="lazy" />
        <div className="h60"><div className="big">60s</div><div><strong>{t.heatFull}</strong><div className="chips"><span>{t.heatChip1}</span><span>{t.heatChip2}</span><span>{t.heatChip3}</span></div></div></div>
        <div className="lv"><div><b>{t.lvSoft}</b>{t.lvSoftT}</div><div><b>{t.lvMed}</b>{t.lvMedT}</div><div><b>{t.lvHigh}</b>{t.lvHighT}</div></div>
      </div></div></section>

      <section className="dk2"><div className="wrap ctr">
        <span className="eyebrow"><span className="pcm-dot" />{t.viralEyebrow}</span>
        <h2>{t.viralTitle[0]}<em>{t.viralTitle[1]}</em>{t.viralTitle[2]}</h2>
        <p className="sub">{t.viralSub[0]}<strong>{t.viralSub[1]}</strong>{t.viralSub[2]}</p>
        <div className="mstrip" ref={strip}>
          <div className="mtrack">
            {[0, 1, 2, 3].flatMap((a) => ROBES.map((r) => (
              <figure key={`${a}-${r.id}`} aria-hidden={a > 0}><img src={r.thumb} alt={rn(r.id)} loading="lazy" /><figcaption>{rn(r.id)}</figcaption></figure>
            )))}
          </div>
        </div>
        <div className="tl">
          <div><small>{t.tl1k}</small><b>{t.tl1t}</b><p>{t.tl1p}</p></div>
          <div><small>{t.tl2k}</small><b>{t.tl2t}</b><p>{t.tl2p}</p></div>
          <div><small>{t.tl3k}</small><b>{t.tl3t}</b><p>{t.tl3p}</p></div>
        </div>
        <a className="btn pk" href="#pcz-top" style={{ maxWidth: 260, margin: "0 auto" }}>{t.reserve}</a>
        <p className="trust">{t.trust}</p>
      </div></section>

      <section className="story"><div className="wrap">
        <div className="ey">{t.storyEy}</div>
        <h2 style={{ color: "#fff" }}>{t.storyTitle}</h2>
        <p>{t.storyP}</p>
        <div className="chips"><span>{t.storyChips[0]}</span><span>{t.storyChips[1]}</span><span>{t.storyChips[2]}</span></div>
      </div></section>

      <Reviews />

      <section style={{ paddingTop: 0 }}><div className="wrap">
        <div className="ctr"><h2>{t.faqTitle}</h2><p className="sub">{t.faqSub}</p></div>
        <div className="faq">
          {FAQ.map((f) => (
            <details key={f.q}><summary>{f.q}</summary><p dangerouslySetInnerHTML={{ __html: f.a }} /></details>
          ))}
        </div>
      </div></section>

      <div className={`stick${stick ? " show" : ""}`} id="pcz-stick">
        <img className="th" alt="" src={ROBES[mods[0]].thumb} />
        <div className="t"><span>{q > 1 ? `${q} ${t.robesWord} · ` : ""}{names.join(", ")}</span><small><span>{euros(total)}</span> · <a href="#pcz-top">{t.change}</a></small></div>
        <button type="button" className="btn" onClick={add}>{t.addToCart}</button>
      </div>

      <div className={`pcm-lb${lb ? " on" : ""}`} onClick={() => setLb(null)}>
        <button type="button" aria-label={t.close}>×</button>
        {lb && <img src={lb} alt="" />}
      </div>
    </div>
  );
}
