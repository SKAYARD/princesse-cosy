"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCart, MAX_ROBES } from "@/lib/cart-store";
import { ADDONS, POWERBANK_PRICE, ROBE_PRICE, ROBES, euros, type RobeId } from "@/lib/catalog";
import { PaymentIcons } from "./PaymentIcons";
import { track } from "./Track";

const TRASH = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6" /></svg>;
const TAG = <svg width="9" height="9" viewBox="0 0 24 24" fill="currentColor"><path d="M3 3h8l10 10-8 8L3 11V3zm5 3a2 2 0 100 4 2 2 0 000-4z" /></svg>;
const TRUCK = <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M2 6h11v10H2zM13 9h4l4 4v3h-8z" /><circle cx="6.5" cy="17.5" r="1.8" /><circle cx="17" cy="17.5" r="1.8" /></svg>;
const SHIELD = <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" /><path d="M9 12l2.2 2.2L15.2 10" /></svg>;
const BADGE = <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="9" r="6" /><path d="M8.5 14.5L7 22l5-2.5L17 22l-1.5-7.5" /><path d="M9.8 9l1.5 1.5L14.3 7.5" /></svg>;

export function CartDrawer() {
  const { cart, count, open, setOpen, update, priced } = useCart();
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");

  const groups = ROBES.map((r) => ({ robe: r, qty: cart.robes.filter((x) => x === r.id).length })).filter((g) => g.qty > 0);
  const total = cart.robes.length;

  function changeRobe(id: RobeId, delta: number) {
    update((c) => {
      const robes = [...c.robes];
      if (delta > 0) { if (robes.length >= MAX_ROBES) return {}; robes.push(id); }
      else { const i = robes.lastIndexOf(id); if (i >= 0) robes.splice(i, 1); }
      return { robes };
    });
  }
  function removeRobe(id: RobeId) { update((c) => ({ robes: c.robes.filter((x) => x !== id) })); }
  function changePb(delta: number) { update((c) => ({ powerbanks: c.powerbanks + delta })); }

  function checkout() {
    setBusy(true); setErr("");
    router.push("/paiement");
    setTimeout(() => { setOpen(false); setBusy(false); }, 400);
  }
  // Retour arrière depuis la page de paiement : Safari restaure la page telle quelle → on réarme le bouton.
  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => { if (e.persisted) { setBusy(false); setErr(""); } };
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);
  // Précharge la page de paiement et Stripe dès que le panier s'ouvre.
  useEffect(() => {
    if (!open) return;
    router.prefetch("/paiement");
    if (!document.querySelector('link[href="https://js.stripe.com/v3"]')) {
      const l = document.createElement("link"); l.rel = "preload"; l.as = "script"; l.href = "https://js.stripe.com/v3"; document.head.appendChild(l);
    }
  }, [open, router]);

  const gifts = priced?.lines.filter((l) => l.kind === "gift") ?? [];
  const savings = (priced?.discount ?? 0) + gifts.reduce((s, g) => s + (g.compareAmount ?? 0), 0);

  return (
    <div className={`pcm-dr${open ? " on" : ""}${busy ? " busy" : ""}`} aria-hidden={!open}>
      <div className="pcm-ov" onClick={() => setOpen(false)} />
      <aside role="dialog" aria-label="Panier">
        <div className="pcm-dh"><b>Panier • {count} article{count > 1 ? "s" : ""}</b><button type="button" className="pcm-x" aria-label="Fermer" onClick={() => setOpen(false)}>×</button></div>
        {count > 0 && (
          <div className="pcm-sh"><b>Félicitations ! La livraison est offerte !</b><div className="pcm-bar"><span>{TRUCK}</span></div></div>
        )}
        <div className="pcm-ls">
          {count === 0 ? (
            <p className="pcm-em">Votre panier est vide.</p>
          ) : (
            <>
              {groups.map(({ robe, qty }) => (
                <div className="pcm-it" key={robe.id}>
                  <img src={robe.thumb} alt="" />
                  <div className="pcm-in">
                    <div className="pcm-tt"><b>Peignoir Chauffant Princesse Cosy</b><button type="button" className="pcm-del" aria-label="Supprimer" onClick={() => removeRobe(robe.id)}>{TRASH}</button></div>
                    <small>{robe.name}</small>
                    <div className="pcm-rw">
                      <span className="pcm-q"><button type="button" aria-label="Moins" onClick={() => changeRobe(robe.id, -1)}>−</button><i>{qty}</i><button type="button" aria-label="Plus" disabled={total >= MAX_ROBES} onClick={() => changeRobe(robe.id, 1)}>+</button></span>
                      <span className="pcm-lp"><em>{euros(qty * ROBE_PRICE)}</em></span>
                    </div>
                  </div>
                </div>
              ))}
              {cart.powerbanks > 0 && (
                <div className="pcm-it">
                  <img src="/img/batterie-sm.webp" alt="" />
                  <div className="pcm-in">
                    <div className="pcm-tt"><b>Batterie externe 10 000 mAh</b><button type="button" className="pcm-del" aria-label="Supprimer" onClick={() => update(() => ({ powerbanks: 0 }))}>{TRASH}</button></div>
                    <small>Jusqu&apos;à 6 h de chaleur sans fil</small>
                    <div className="pcm-rw">
                      <span className="pcm-q"><button type="button" aria-label="Moins" onClick={() => changePb(-1)}>−</button><i>{cart.powerbanks}</i><button type="button" aria-label="Plus" disabled={cart.powerbanks >= total} onClick={() => changePb(1)}>+</button></span>
                      <span className="pcm-lp"><em>{euros(cart.powerbanks * POWERBANK_PRICE)}</em></span>
                    </div>
                  </div>
                </div>
              )}
              {gifts.map((g) => (
                <div className="pcm-it" key={g.sku}>
                  <img src={g.image} alt="" />
                  <div className="pcm-in">
                    <div className="pcm-tt"><b>{g.name}</b></div>
                    <span className="pcm-pr"><s>{euros(g.compareAmount ?? 0)}</s> <em>{euros(0)}</em></span>
                    <span className="pcm-tg">{TAG} {g.sku === "gift-chaussettes" ? "Offertes dès 3 peignoirs" : "Offert dès 2 peignoirs"}</span>
                    <div className="pcm-rw"><span className="pcm-lp"><s>{euros(g.compareAmount ?? 0)}</s> <em>{euros(0)}</em><u>(Vous économisez {euros(g.compareAmount ?? 0)})</u></span></div>
                  </div>
                </div>
              ))}
              <div className="pcm-ad">
                {([ADDONS.protection, ADDONS.guarantee] as const).map((a) => {
                  const on = a.id === "protection" ? cart.protection : cart.guarantee;
                  return (
                    <button type="button" key={a.id} className={`pcm-pp${on ? " on" : ""}`} aria-pressed={on} onClick={() => update(() => (a.id === "protection" ? { protection: !on } : { guarantee: !on }))}>
                      {a.id === "protection" ? SHIELD : BADGE}
                      <span className="tx"><b>{a.name}<em>{euros(a.price)}</em></b><small>{a.text}</small></span>
                      <i>✓</i>
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
        {count > 0 && priced && (
          <div className="pcm-ft">
            {savings > 0 && <div className="pcm-r pcm-sv"><span>Économies</span><span>−{euros(savings)}</span></div>}
            <div className="pcm-r pcm-st"><span>Sous-total</span><span>{euros(priced.total)}</span></div>
            {err && <p className="pcm-er">{err}</p>}
            <button type="button" className="pcm-co" onClick={checkout} disabled={busy}>{busy ? "Redirection…" : "Paiement"}</button>
            <div className="pcm-pi"><PaymentIcons /></div>
          </div>
        )}
      </aside>
    </div>
  );
}
