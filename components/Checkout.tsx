"use client";
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { loadStripe, type StripeElementsOptions, type StripeExpressCheckoutElementConfirmEvent } from "@stripe/stripe-js";
import { Elements, ExpressCheckoutElement, PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useCart } from "@/lib/cart-store";
import { euros, SHIPPING_COUNTRIES, type PricedCart } from "@/lib/catalog";
import { track } from "@/components/Track";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "");

const APPEARANCE: StripeElementsOptions["appearance"] = {
  theme: "stripe",
  variables: {
    colorPrimary: "#c9306d",
    colorText: "#3d1430",
    colorDanger: "#c0392b",
    fontFamily: "Figtree, system-ui, sans-serif",
    borderRadius: "8px",
    fontSizeBase: "15px",
  },
  rules: {
    ".Input": { borderColor: "#dcdcdc", boxShadow: "none", padding: "13px 12px" },
    ".Input:focus": { borderColor: "#c9306d", boxShadow: "0 0 0 1px #c9306d" },
    ".Label": { color: "#5a5a5a", fontSize: "13px" },
    ".AccordionItem": { borderColor: "#dcdcdc", boxShadow: "none" },
    ".AccordionItem--selected": { borderColor: "#c9306d", backgroundColor: "#fff" },
  },
};

const countryNames = (() => {
  try { return new Intl.DisplayNames(["fr"], { type: "region" }); } catch { return null; }
})();
const COUNTRIES = [...SHIPPING_COUNTRIES]
  .map((c) => ({ code: c, name: countryNames?.of(c) ?? c }))
  .sort((a, b) => (a.code === "FR" ? -1 : b.code === "FR" ? 1 : a.name.localeCompare(b.name, "fr")));

interface Form {
  email: string; country: string; firstName: string; lastName: string; line1: string; line2: string; postal: string; city: string; phone: string;
}
const EMPTY_FORM: Form = { email: "", country: "FR", firstName: "", lastName: "", line1: "", line2: "", postal: "", city: "", phone: "" };

/** Page de paiement intégrée : panier → PaymentIntent → formulaire + Stripe Elements. */
export function Checkout() {
  const { cart, priced } = useCart();
  const [intent, setIntent] = useState<{ id: string; clientSecret: string; priced: PricedCart } | null>(null);
  const [err, setErr] = useState("");
  const [ready, setReady] = useState(false);
  const started = useRef(false);

  useEffect(() => { setReady(true); }, []);
  useEffect(() => {
    if (!ready || started.current || cart.robes.length === 0) return;
    started.current = true;
    track("begin_checkout", priced?.total);
    fetch("/api/payment-intent", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ cart }) })
      .then(async (r) => { const j = await r.json(); if (!r.ok) throw new Error(j.error || "Erreur"); setIntent(j); })
      .catch((e) => setErr((e as Error).message));
  }, [ready, cart, priced]);

  if (!ready) return <div className="ck-wrap"><p className="ck-muted">Chargement…</p></div>;
  if (cart.robes.length === 0) {
    return (
      <div className="ck-wrap ck-empty">
        <h1>Votre panier est vide</h1>
        <p>Choisissez votre peignoir pour continuer.</p>
        <Link href="/" className="ck-btn">Retour à la boutique</Link>
      </div>
    );
  }
  if (err) return <div className="ck-wrap ck-empty"><h1>Paiement indisponible</h1><p>{err}</p><Link href="/?panier=1" className="ck-btn">Retour au panier</Link></div>;
  if (!intent) return <div className="ck-wrap"><p className="ck-muted">Préparation du paiement sécurisé…</p></div>;

  const options: StripeElementsOptions = { clientSecret: intent.clientSecret, appearance: APPEARANCE, locale: "fr", loader: "auto" };
  return (
    <Elements stripe={stripePromise} options={options}>
      <CheckoutForm intentId={intent.id} clientSecret={intent.clientSecret} priced={intent.priced} />
    </Elements>
  );
}

function Summary({ priced, open, onToggle, mobile }: { priced: PricedCart; open?: boolean; onToggle?: () => void; mobile?: boolean }) {
  const list = (
    <div className="ck-sum">
      <ul className="ck-items">
        {priced.lines.map((l) => (
          <li key={l.sku}>
            <div className="ck-thumb">
              {l.image ? <img src={l.image} alt="" /> : <span className="ck-thumb-ph">✓</span>}
              <span className="ck-qty">{l.quantity}</span>
            </div>
            <div className="ck-item-txt">
              <strong>{l.name}</strong>
              {l.description && <small>{l.description}</small>}
            </div>
            <div className="ck-item-price">
              {l.unitAmount === 0 ? <><s>{l.compareAmount ? euros(l.compareAmount) : ""}</s><b>Offert</b></> : euros(l.unitAmount * l.quantity)}
            </div>
          </li>
        ))}
      </ul>
      <div className="ck-totals">
        <div><span>Sous-total · {priced.lines.filter((l) => l.unitAmount > 0).reduce((n, l) => n + l.quantity, 0)} articles</span><span>{euros(priced.subtotal)}</span></div>
        {priced.discount > 0 && <div><span>Remise lot de {priced.bundle}</span><span>−{euros(priced.discount)}</span></div>}
        <div><span>Livraison</span><span className="ck-free">Offerte</span></div>
        <div className="ck-grand"><span>Total</span><span><small>EUR</small> {euros(priced.total)}</span></div>
      </div>
    </div>
  );
  if (!mobile) return <aside className="ck-side">{list}</aside>;
  return (
    <div className="ck-mobile-sum">
      <button type="button" className="ck-sum-bar" onClick={onToggle} aria-expanded={open}>
        <span>Résumé de la commande <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ transform: open ? "rotate(180deg)" : undefined }}><path d="M6 9l6 6 6-6" /></svg></span>
        <span className="ck-sum-total">
          {priced.discount > 0 && <s>{euros(priced.subtotal)}</s>}
          <b>{euros(priced.total)}</b>
        </span>
      </button>
      {open && <div className="ck-sum-drop">{list}</div>}
    </div>
  );
}

function Field({ k, label, type, auto, half, value, onChange, error }: { k: keyof Form; label: string; type: string; auto?: string; half?: boolean; value: string; onChange: (e: { target: { value: string; checked?: boolean; type?: string } }) => void; error?: string }) {
  return (
    <label className={`ck-field${half ? " half" : ""}${error ? " err" : ""}`}>
      <input type={type} value={value} onChange={onChange} autoComplete={auto} placeholder=" " inputMode={k === "phone" ? "tel" : k === "email" ? "email" : undefined} />
      <span>{label}</span>
      {error && <em>{error}</em>}
    </label>
  );
}

/** Boutons express (PayPal, Apple Pay, Google Pay) dans leur propre groupe Elements,
 *  pour que le Payment Element continue d'afficher Apple Pay / Google Pay dans sa liste. */
function ExpressPay({ clientSecret, priced, saveDetails, setMsg, base }: {
  clientSecret: string; priced: PricedCart; base: string; setMsg: (m: string) => void;
  saveDetails: (d: { email: string; name: string; phone: string; shipping: Record<string, string | undefined> }) => Promise<void>;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const [expressReady, setExpressReady] = useState(false);

  // Paiement express (Apple Pay, Google Pay, PayPal) : l'adresse vient du portefeuille.
  async function onExpressConfirm(ev: StripeExpressCheckoutElementConfirmEvent) {
    if (!stripe || !elements) return;
    setMsg("");
    try {
      const ship = ev.shippingAddress;
      const bill = ev.billingDetails;
      const addr = ship?.address ?? bill?.address;
      await saveDetails({
        email: bill?.email || "",
        name: ship?.name || bill?.name || "",
        phone: bill?.phone || "",
        shipping: { line1: addr?.line1, line2: addr?.line2 ?? undefined, postal_code: addr?.postal_code, city: addr?.city, state: addr?.state ?? undefined, country: addr?.country },
      });
      const { error } = await stripe.confirmPayment({
        elements,
        clientSecret,
        confirmParams: { return_url: `${base}/merci`, receipt_email: bill?.email || undefined },
      });
      if (error) { ev.paymentFailed({ reason: "fail" }); setMsg(error.message || "Le paiement a échoué."); }
    } catch (e) {
      ev.paymentFailed({ reason: "fail" });
      setMsg((e as Error).message);
    }
  }

  return (
    <section className={`ck-express${expressReady ? "" : " hidden"}`}>
            <p className="ck-express-title">Paiement express</p>
            <ExpressCheckoutElement
              onConfirm={onExpressConfirm}
              onReady={({ availablePaymentMethods }) => setExpressReady(!!availablePaymentMethods)}
              onClick={({ resolve }) => resolve({
                emailRequired: true,
                phoneNumberRequired: true,
                shippingAddressRequired: true,
                allowedShippingCountries: [...SHIPPING_COUNTRIES],
                shippingRates: [{ id: "free", displayName: "Livraison offerte", amount: 0 }],
                lineItems: priced.lines.map((l) => ({ name: l.quantity > 1 ? `${l.quantity} × ${l.name}` : l.name, amount: l.unitAmount * l.quantity })).concat(priced.discount > 0 ? [{ name: `Remise lot de ${priced.bundle}`, amount: -priced.discount }] : []),
                business: { name: "Princesse Cosy" },
              })}
              options={{
                buttonHeight: 44,
                buttonType: { applePay: "plain", googlePay: "plain", paypal: "paypal" },
                buttonTheme: { paypal: "gold", applePay: "black", googlePay: "black" },
                paymentMethodOrder: ["paypal", "apple_pay", "google_pay"],
                paymentMethods: { link: "never", amazonPay: "never", klarna: "never", applePay: "always", googlePay: "always" },
                layout: { maxColumns: 3, maxRows: 2 },
              }}
            />
            <div className="ck-or"><span>OU</span></div>
          </section>
  );
}

function CheckoutForm({ intentId, clientSecret, priced }: { intentId: string; clientSecret: string; priced: PricedCart }) {
  const stripe = useStripe();
  const elements = useElements();
  const [form, setForm] = useState<Form>(EMPTY_FORM);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [sumOpen, setSumOpen] = useState(false);
  const [bottomOpen, setBottomOpen] = useState(false);
  const [touched, setTouched] = useState(false);
  const base = typeof location !== "undefined" ? location.origin : "";

  const set = (k: keyof Form) => (e: { target: { value: string; checked?: boolean; type?: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.type === "checkbox" ? !!e.target.checked : e.target.value }));

  const errors = useMemo(() => {
    const e: Partial<Record<keyof Form, string>> = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = "Saisissez une adresse e-mail valide";
    if (!form.firstName.trim()) e.firstName = "Saisissez un prénom";
    if (!form.lastName.trim()) e.lastName = "Saisissez un nom";
    if (!form.line1.trim()) e.line1 = "Saisissez une adresse";
    if (!form.postal.trim()) e.postal = "Saisissez un code postal";
    if (!form.city.trim()) e.city = "Saisissez une ville";
    if (form.phone.replace(/\D/g, "").length < 6) e.phone = "Saisissez un numéro de téléphone";
    return e;
  }, [form]);

  const saveDetails = useCallback(async (d: { email: string; name: string; phone: string; shipping: Record<string, string | undefined> }) => {
    const r = await fetch("/api/payment-intent", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ id: intentId, clientSecret, ...d }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || "Impossible d'enregistrer vos coordonnées");
  }, [intentId, clientSecret]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!stripe || !elements) return;
    if (Object.keys(errors).length) {
      const first = document.querySelector(".ck-field.err input, .ck-field.err select") as HTMLElement | null;
      first?.focus();
      setMsg("Vérifiez les champs en rouge.");
      return;
    }
    setBusy(true); setMsg("");
    try {
      const { error: subErr } = await elements.submit();
      if (subErr) throw new Error(subErr.message || "Vérifiez vos informations de paiement.");
      const name = `${form.firstName.trim()} ${form.lastName.trim()}`;
      await saveDetails({
        email: form.email.trim(), name, phone: form.phone.trim(),
        shipping: { line1: form.line1.trim(), line2: form.line2.trim() || undefined, postal_code: form.postal.trim(), city: form.city.trim(), country: form.country },
      });
      const { error } = await stripe.confirmPayment({
        elements,
        clientSecret,
        confirmParams: {
          return_url: `${base}/merci`,
          receipt_email: form.email.trim(),
          payment_method_data: {
            billing_details: {
              name, email: form.email.trim(), phone: form.phone.trim(),
              address: { line1: form.line1.trim(), line2: form.line2.trim() || undefined, postal_code: form.postal.trim(), city: form.city.trim(), country: form.country },
            },
          },
        },
      });
      if (error) throw new Error(error.message || "Le paiement a échoué.");
    } catch (e2) {
      setMsg((e2 as Error).message);
      setBusy(false);
    }
  }

  const F = ({ k, label, type = "text", auto, half }: { k: keyof Form; label: string; type?: string; auto?: string; half?: boolean }) => (
    <Field k={k} label={label} type={type} auto={auto} half={half} value={String(form[k])} onChange={set(k)} error={touched ? errors[k] : undefined} />
  );

  return (
    <div className="ck-wrap">
      <Summary priced={priced} mobile open={sumOpen} onToggle={() => setSumOpen((o) => !o)} />
      <div className="ck-cols">
        <form className="ck-main" onSubmit={onSubmit} noValidate>
          <Elements stripe={stripePromise} options={{ clientSecret, appearance: APPEARANCE, locale: "fr" }}>
            <ExpressPay clientSecret={clientSecret} priced={priced} saveDetails={saveDetails} setMsg={setMsg} base={base} />
          </Elements>

          <section className="ck-sec">
            <h2>Contact</h2>
            <F k="email" label="Adresse e-mail" type="email" auto="email" />
          </section>

          <section className="ck-sec">
            <h2>Livraison</h2>
            <label className="ck-field ck-select">
              <select value={form.country} onChange={set("country")} autoComplete="country">
                {COUNTRIES.map((c) => <option key={c.code} value={c.code}>{c.name}</option>)}
              </select>
              <span>Pays/région</span>
            </label>
            <div className="ck-row">
              <F k="firstName" label="Prénom" auto="given-name" half />
              <F k="lastName" label="Nom" auto="family-name" half />
            </div>
            <F k="line1" label="Adresse" auto="address-line1" />
            <F k="line2" label="Appartement, suite, etc. (facultatif)" auto="address-line2" />
            <div className="ck-row">
              <F k="postal" label="Code postal" auto="postal-code" half />
              <F k="city" label="Ville" auto="address-level2" half />
            </div>
            <F k="phone" label="Téléphone" type="tel" auto="tel" />
          </section>

          <section className="ck-sec">
            <h2>Mode de livraison</h2>
            <div className="ck-ship">
              <span className="ck-radio" aria-hidden /> <span>Livraison offerte</span><b>Gratuit</b>
            </div>
          </section>

          <section className="ck-sec">
            <h2>Paiement</h2>
            <p className="ck-muted">Toutes les transactions sont sécurisées et chiffrées.</p>
            <PaymentElement
              options={{
                layout: { type: "accordion", defaultCollapsed: false, radios: "always", spacedAccordionItems: false },
                paymentMethodOrder: ["card", "apple_pay", "google_pay", "paypal", "klarna", "amazon_pay", "bancontact"],
                wallets: { applePay: "auto", googlePay: "auto", link: "never" },
                fields: { billingDetails: { name: "never", email: "never", phone: "never", address: "never" } },
                terms: { card: "never", paypal: "never", klarna: "never", bancontact: "never" },
              }}
            />
          </section>

          <div className="ck-bottom-sum">
            <button type="button" className="ck-totbar" onClick={() => setBottomOpen((o) => !o)} aria-expanded={bottomOpen}>
              <span className={`ck-stack${priced.lines.length > 1 ? " multi" : ""}`}>
                {priced.lines[1]?.image && <img className="ck-stack-back" src={priced.lines[1].image} alt="" />}
                <span className="ck-thumb">{priced.lines[0]?.image && <img src={priced.lines[0].image} alt="" />}</span>
              </span>
              <span className="ck-totbar-txt"><b>Total</b><small>{priced.lines.reduce((n, l) => n + l.quantity, 0)} articles</small></span>
              <span className="ck-totbar-price">
                {priced.discount > 0 && <s>{euros(priced.subtotal)}</s>}
                <span><small>EUR</small> <b>{euros(priced.total)}</b></span>
              </span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" style={{ transform: bottomOpen ? "rotate(180deg)" : undefined }}><path d="M6 9l6 6 6-6" /></svg>
            </button>
            {bottomOpen && <div className="ck-sum-drop"><Summary priced={priced} /></div>}
          </div>

          {msg && <p className="ck-error" role="alert">{msg}</p>}
          <button type="submit" className="ck-btn ck-pay" disabled={busy || !stripe}>
            {busy ? "Paiement en cours…" : `Payer ${euros(priced.total)}`}
          </button>
          <p className="ck-consent">En validant, vous acceptez nos <Link href="/cgv" target="_blank">conditions générales de vente</Link> et notre <Link href="/retours" target="_blank">politique de retour</Link>.</p>
          <p className="ck-secure">🔒 Paiement sécurisé par Stripe</p>
          <p className="ck-links"><Link href="/retours">Politique de remboursement</Link><Link href="/livraison">Livraison</Link><Link href="/confidentialite">Confidentialité</Link><Link href="/cgv">CGV</Link></p>
        </form>
        <div className="ck-desktop-sum"><Summary priced={priced} /></div>
      </div>
    </div>
  );
}
