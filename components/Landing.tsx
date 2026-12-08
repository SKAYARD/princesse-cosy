"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { useCart } from "@/lib/cart-store";
import { BUNDLE_DISCOUNT, GALLERY_EXTRA, GIFTS, POWERBANK_PRICE, ROBE_PRICE, ROBES, SHIP_NOTE, euros, type RobeId } from "@/lib/catalog";
import { COUNTDOWN_LABEL, FAQ, REVIEW_STATS, STEPS } from "@/lib/content";
import { Header } from "./Header";
import { Reels } from "./Reels";
import { Reviews } from "./Reviews";
import { track } from "./Track";

const GALLERY = [...ROBES.map((r) => ({ src: r.image, label: r.name, robe: r.id as RobeId | null })), ...GALLERY_EXTRA.map((g) => ({ src: g.image, label: g.label, robe: null as RobeId | null }))];

function tot(n: number) { return n * ROBE_PRICE - (BUNDLE_DISCOUNT[n] ?? 0); }
function z(x: number) { return (x < 10 ? "0" : "") + x; }

export function Landing() {
  const { addSelection } = useCart();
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
  const names = useMemo(() => { const n: string[] = []; mods.forEach((k) => { if (!n.includes(ROBES[k].name)) n.push(ROBES[k].name); }); return n; }, [mods]);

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

  const per = (n: number) => euros(Math.round(tot(n) / n)) + " le peignoir";

  return (
    <div className="pcz" id="pcz-top">
      {cd && (
        <div className="cd" id="pcz-cd" role="timer"><span>{COUNTDOWN_LABEL}</span><span className="bx"><b><span>{cd.d}</span><small>JOURS</small></b>:<b><span>{cd.h}</span><small>H</small></b>:<b><span>{cd.m}</span><small>MIN</small></b>:<b><span>{cd.s}</span><small>SEC</small></b></span></div>
      )}
      <Header landing />

      <div className="top">
        <div className="gal">
          <div className="carw">
            <span className="badge60">CHAUD EN 60 SECONDES</span>
            <div className="car" id="pcz-car" ref={car} onScroll={onScroll} style={{ cursor: "zoom-in" }} onClick={(e) => { const i = (e.target as HTMLElement).closest("img"); if (i) setLb(i.getAttribute("src")); }}>
              {GALLERY.map((g, i) => (
                <div key={g.src}><img src={g.src} alt={g.label} loading={i === 0 ? "eager" : "lazy"} /></div>
              ))}
            </div>
            <button type="button" className="arr pv" aria-label="Image précédente" onClick={() => go(idx - 1)}>‹</button>
            <button type="button" className="arr nx" aria-label="Image suivante" onClick={() => go(idx + 1)}>›</button>
            <span className="cnt">{idx + 1} / {GALLERY.length}</span>
            <div className="pcm-zh"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5M11 8v6M8 11h6" /></svg> Touchez pour zoomer</div>
          </div>
          <div className="ths">
            {GALLERY.map((g, i) => (
              <button type="button" key={g.src} className={i === idx ? "on" : ""} onClick={() => go(i)}><img src={g.src} alt={g.label} loading="lazy" /><span>{g.label}</span></button>
            ))}
          </div>
        </div>

        <div className="buy">
          <a href="#pcz-avis" className="rate"><span className="stars">★★★★★</span> {REVIEW_STATS.avg} · {REVIEW_STATS.total} avis</a>
          <h1>Peignoir Chauffant Princesse Cosy</h1>
          <div className="pr"><span className="now">{euros(ROBE_PRICE)}</span></div>
          <div className="chips"><span>Chaud en 60 s</span><span>3 niveaux de chauffe</span><span>Télécommande + prise incluses</span></div>

          <div className="lbl">Choisissez votre lot</div>
          <div id="pcz-bundles">
            {[1, 2, 3].map((n) => (
              <div className={`bdl${q === n ? " on" : ""}`} key={n} data-q={n}>
                <button type="button" className="opt" aria-pressed={q === n} onClick={() => setBundle(n)}>
                  {n === 2 && <span className="tag">LE PRÉFÉRÉ</span>}
                  {n === 3 && <span className="tag">MEILLEUR PRIX</span>}
                  <span className="row">
                    <span>
                      <strong>{n === 1 ? "1 peignoir" : n === 2 ? "2 peignoirs, un à offrir" : "3 peignoirs, le pack famille"}</strong>
                      <small>{n === 1 ? "Livraison offerte" : n === 2 ? per(2) + " · + masque de nuit" : per(3) + " · + masque et chaussettes"}</small>
                    </span>
                    <span className="amt">{euros(tot(n))}{n > 1 && <s>{euros(n * ROBE_PRICE)}</s>}</span>
                  </span>
                </button>
                <div className="bb">
                  {q === n && mods.map((mk, i) => (
                    <div className="pick" key={i}>
                      <div className="pkh"><span>{q > 1 ? `PEIGNOIR ${i + 1}` : "VOTRE PEIGNOIR"}</span><b>{ROBES[mk].name}</b></div>
                      <div className="sw">
                        {ROBES.map((r, k) => (
                          <button type="button" key={r.id} className={`swb${mk === k ? " on" : ""}`} title={r.name} aria-label={r.name} onClick={() => { const m = [...mods]; m[i] = k; setMods(m); showRobe(r.id); }}><img src={r.thumb} alt="" /></button>
                        ))}
                      </div>
                      {q > 1 && (
                        <button type="button" className="pbr" aria-pressed={pbs[i]} onClick={() => { const p = [...pbs]; p[i] = !p[i]; setPbs(p); }}><i>✓</i><span>Ajouter une batterie au peignoir {i + 1}</span><b>+{euros(POWERBANK_PRICE)}</b></button>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="lbl">Ajouter une batterie ?</div>
          <div className="pbg">
            <button type="button" className="pbc" aria-pressed={nb === 0} onClick={() => setPbs(mods.map(() => false))}><span className="im"><img src={ROBES[0].thumb} alt="" /></span><strong>Peignoir seul</strong><span>Chauffe branché sur secteur</span><b>Inclus</b></button>
            <button type="button" className="pbc" aria-pressed={nb === q} onClick={() => setPbs(mods.map(() => true))}><span className="tag">LE PLUS CHOISI</span><span className="im"><img src={ROBES[0].thumb} alt="" />+<img src="/img/batterie-sm.webp" alt="" /></span><strong>Avec batterie</strong><span className="hl">Chauffé partout</span><span>Sans prise · jusqu&apos;à 6 h</span><b>+{euros(POWERBANK_PRICE)}</b></button>
          </div>

          <div className="gf">
            <div className="gh"><span>CADEAUX OFFERTS</span><span>{unlocked} SUR 3 DÉBLOQUÉ{unlocked > 1 ? "S" : ""}</span></div>
            <div className="pg"><i style={{ width: `${Math.round((unlocked / 3) * 100)}%` }} /></div>
            <div className="gifts">
              <div className="on"><span className="gi fr">👑<span>OFFERT</span></span>Livraison offerte<small>DÉBLOQUÉ</small></div>
              <div className={q >= 2 ? "on" : ""}><span className="gi"><img src={GIFTS.mask.image} alt="" /></span>{GIFTS.mask.name}<small>{q >= 2 ? "DÉBLOQUÉ" : "DÈS 2"}</small></div>
              <div className={q >= 3 ? "on" : ""}><span className="gi"><img src={GIFTS.socks.image} alt="" /></span>{GIFTS.socks.name}<small>{q >= 3 ? "DÉBLOQUÉ" : "DÈS 3"}</small></div>
            </div>
          </div>

          <button type="button" className="btn" id="pcz-add" ref={addBtn} onClick={add}>Ajouter au panier — {euros(total)}</button>
          <p className="note">{SHIP_NOTE}</p>
          <p className="trust">Livraison offerte &nbsp;·&nbsp; Retours 30 jours &nbsp;·&nbsp; Paiement sécurisé</p>
        </div>
      </div>

      <Reels />

      <section className="dk"><div className="wrap ctr">
        <span className="eyebrow">Comment ça marche</span>
        <h2>Chaud en 3 étapes.<br />Lavable en 2.</h2>
        <p className="sub">Faites défiler : tout ce qu&apos;il faut savoir en moins d&apos;une minute.</p>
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
          <div className="pcs-dots">{STEPS.map((_, k) => <button type="button" key={k} className={k === stepIdx ? "on" : ""} aria-label={`Étape ${k + 1}`} onClick={() => goStep(k)}>{k + 1}</button>)}</div>
        </div>
      </div></section>

      <section className="dk"><div className="wrap"><div className="heat">
        <span className="eyebrow">La chaleur</span>
        <h2>Sur secteur ou sans fil.<br />Une reine en 60 secondes.</h2>
        <img src="/img/chaleur.webp" alt="Peignoir et télécommande de chauffe" loading="lazy" />
        <div className="h60"><div className="big">60s</div><div><strong>pour une chaleur complète</strong><div className="chips"><span>3 niveaux de chauffe</span><span>Sans fil jusqu&apos;à 6 h</span><span>Arrêt auto après 2 h</span></div></div></div>
        <div className="lv"><div><b>Doux</b>Soirée film</div><div><b>Moyen</b>Matins frais</div><div><b>Fort</b>Nuits glaciales</div></div>
      </div></div></section>

      <section className="dk2"><div className="wrap ctr">
        <span className="eyebrow"><span className="pcm-dot" />On devient viral</span>
        <h2>Plus de <em>1 000</em> peignoirs chauffants de princesse en production.</h2>
        <p className="sub">Depuis que nos peignoirs ont explosé sur les réseaux, les commandes arrivent plus vite que prévu. Notre plus gros lot est en cours de finition et <strong>part sous 2 semaines</strong>. Réservez le vôtre aujourd&apos;hui pour garder votre place au prix de l&apos;offre.</p>
        <div className="mstrip" ref={strip}>
          <div className="mtrack">
            {[0, 1, 2, 3].flatMap((a) => ROBES.map((r) => (
              <figure key={`${a}-${r.id}`} aria-hidden={a > 0}><img src={r.thumb} alt={r.name} loading="lazy" /><figcaption>{r.name}</figcaption></figure>
            )))}
          </div>
        </div>
        <div className="tl">
          <div><small>AUJOURD&apos;HUI</small><b>Vous réservez</b><p>Votre peignoir est bloqué dans ce lot au prix du jour. Le suivi est envoyé par e-mail sous 1 à 2 jours.</p></div>
          <div><small>SOUS 2 SEMAINES</small><b>Terminé et expédié</b><p>Votre peignoir est finalisé, contrôlé puis remis au transporteur.</p></div>
          <div><small>6 À 9 JOURS PLUS TARD</small><b>Chez vous</b><p>Suivez-le jusqu&apos;au bout depuis notre page Suivre ma commande.</p></div>
        </div>
        <a className="btn pk" href="#pcz-top" style={{ maxWidth: 260, margin: "0 auto" }}>Réserver mon peignoir →</a>
        <p className="trust">Livraison offerte · Retours 30 jours · Paiement sécurisé</p>
      </div></section>

      <section className="story"><div className="wrap">
        <div className="ey">IL ÉTAIT UNE NUIT D&apos;HIVER</div>
        <h2 style={{ color: "#fff" }}>Vous n&apos;avez jamais cessé de croire aux contes de fées. Maintenant, vous pouvez en porter un.</h2>
        <p>Des modèles de conte, enveloppés de sherpa chauffante. Pour la petite fille en vous, pour votre fille, ou pour l&apos;amie qui chante encore toutes les paroles en voiture.</p>
        <div className="chips"><span>Soirées film</span><span>Mère &amp; fille</span><span>Le cadeau qu&apos;elle gardera</span></div>
      </div></section>

      <Reviews />

      <section style={{ paddingTop: 0 }}><div className="wrap">
        <div className="ctr"><h2>Vos questions, nos réponses</h2><p className="sub">Touchez une question pour voir la réponse.</p></div>
        <div className="faq">
          {FAQ.map((f) => (
            <details key={f.q}><summary>{f.q}</summary><p dangerouslySetInnerHTML={{ __html: f.a }} /></details>
          ))}
        </div>
      </div></section>

      <div className={`stick${stick ? " show" : ""}`} id="pcz-stick">
        <img className="th" alt="" src={ROBES[mods[0]].thumb} />
        <div className="t"><span>{q > 1 ? `${q} peignoirs · ` : ""}{names.join(", ")}</span><small><span>{euros(total)}</span> · <a href="#pcz-top">Changer</a></small></div>
        <button type="button" className="btn" onClick={add}>Ajouter au panier</button>
      </div>

      <div className={`pcm-lb${lb ? " on" : ""}`} onClick={() => setLb(null)}>
        <button type="button" aria-label="Fermer">×</button>
        {lb && <img src={lb} alt="" />}
      </div>
    </div>
  );
}
