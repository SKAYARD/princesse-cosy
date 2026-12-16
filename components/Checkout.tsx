"use client";
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { loadStripe, type StripeElementsOptions, type StripeExpressCheckoutElementConfirmEvent } from "@stripe/stripe-js";
import { AddressElement, Elements, ExpressCheckoutElement, PaymentElement, useElements, useStripe } from "@stripe/react-stripe-js";
import { useCart } from "@/lib/cart-store";
import { euros, localizeCart, SHIPPING_COUNTRIES, type CartInput as Cart, type PricedCart } from "@/lib/catalog";
import { useLang } from "@/lib/lang-context";
import { DEFAULT_COUNTRY, type Dict, type Lang } from "@/lib/i18n";
import { track } from "@/components/Track";

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY || "");
// (même clé, même script : loadStripe renvoie l'instance déjà chargée par cart-store)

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

interface Details { email: string; name: string; phone: string; shipping: Record<string, string | undefined> }

interface Form { email: string }
const EMPTY_FORM: Form = { email: "" };

/** Page de paiement intégrée : les Elements s'affichent tout de suite (mode différé),
 *  le PaymentIntent n'est créé qu'au moment où le client valide. */
export function Checkout() {
  const { cart, priced: pricedFr, setOpen } = useCart();
  const { lang, t, href } = useLang();
  const priced = pricedFr ? localizeCart(pricedFr, lang) : null;
  const [ready, setReady] = useState(false);
  const tracked = useRef(false);

  useEffect(() => { setReady(true); setOpen(false); }, [setOpen]);
  useEffect(() => {
    if (!ready || tracked.current || cart.robes.length === 0) return;
    tracked.current = true;
    track("begin_checkout", priced?.total);
  }, [ready, cart, priced]);

  if (!ready) return <div className="ck-wrap"><p className="ck-muted">{t.loading}</p></div>;
  if (cart.robes.length === 0 || !priced) {
    return (
      <div className="ck-wrap ck-empty">
        <h1>{t.ckEmptyTitle}</h1>
        <p>{t.ckEmptyP}</p>
        <Link href={href("/")} className="ck-btn">{t.ckBack}</Link>
      </div>
    );
  }

  const options: StripeElementsOptions = { mode: "payment", amount: priced.total, currency: "eur", appearance: APPEARANCE, locale: lang, loader: "always" };
  return (
    <Elements stripe={stripePromise} options={options}>
      <CheckoutForm cart={cart} priced={priced} lang={lang} t={t} href={href} />
    </Elements>
  );
}

function Summary({ priced, open, onToggle, mobile, t }: { priced: PricedCart; open?: boolean; onToggle?: () => void; mobile?: boolean; t: Dict }) {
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
              {l.unitAmount === 0 ? <><s>{l.compareAmount ? euros(l.compareAmount) : ""}</s><b>{t.free}</b></> : euros(l.unitAmount * l.quantity)}
            </div>
          </li>
        ))}
      </ul>
      <div className="ck-totals">
        <div><span>{t.subtotal} · {priced.lines.filter((l) => l.unitAmount > 0).reduce((n, l) => n + l.quantity, 0)} {t.items}</span><span>{euros(priced.subtotal)}</span></div>
        {priced.discount > 0 && <div><span>{t.bundleDiscount(priced.bundle)}</span><span>−{euros(priced.discount)}</span></div>}
        <div><span>{t.deliverySec}</span><span className="ck-free">{t.free}</span></div>
        <div className="ck-grand"><span>{t.total}</span><span><small>EUR</small> {euros(priced.total)}</span></div>
      </div>
    </div>
  );
  if (!mobile) return <aside className="ck-side">{list}</aside>;
  return (
    <div className="ck-mobile-sum">
      <button type="button" className="ck-sum-bar" onClick={onToggle} aria-expanded={open}>
        <span>{t.summary} <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ transform: open ? "rotate(180deg)" : undefined }}><path d="M6 9l6 6 6-6" /></svg></span>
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
      <input type={type} value={value} onChange={onChange} autoComplete={auto} placeholder=" " inputMode={k === "email" ? "email" : undefined} />
      <span>{label}</span>
      {error && <em>{error}</em>}
    </label>
  );
}

/** Boutons express (PayPal, Apple Pay, Google Pay) dans leur propre groupe Elements,
 *  pour que le Payment Element continue d'afficher Apple Pay / Google Pay dans sa liste. */
function ExpressPay({ priced, createIntent, setMsg, base, t, lang }: {
  priced: PricedCart; base: string; setMsg: (m: string) => void; t: Dict; lang: Lang;
  createIntent: (d: Details) => Promise<string>;
}) {
  const stripe = useStripe();
  const elements = useElements();
  const [express, setExpress] = useState<"loading" | "ready" | "none">("loading");

  // Paiement express (Apple Pay, Google Pay, PayPal) : l'adresse vient du portefeuille.
  async function onExpressConfirm(ev: StripeExpressCheckoutElementConfirmEvent) {
    if (!stripe || !elements) return;
    setMsg("");
    try {
      const ship = ev.shippingAddress;
      const bill = ev.billingDetails;
      const addr = ship?.address ?? bill?.address;
      const { error: subErr } = await elements.submit();
      if (subErr) throw new Error(subErr.message || t.payImpossible);
      const clientSecret = await createIntent({
        email: bill?.email || "",
        name: ship?.name || bill?.name || "",
        phone: bill?.phone || "",
        shipping: { line1: addr?.line1, line2: addr?.line2 ?? undefined, postal_code: addr?.postal_code, city: addr?.city, state: addr?.state ?? undefined, country: addr?.country },
      });
      const { error } = await stripe.confirmPayment({
        elements,
        clientSecret,
        confirmParams: {
          return_url: `${base}${lang === "fr" ? "" : "/" + lang}/merci`,
          receipt_email: bill?.email || undefined,
          shipping: addr ? { name: ship?.name || bill?.name || "", phone: bill?.phone || undefined, address: { line1: addr.line1 || "", line2: addr.line2 || undefined, postal_code: addr.postal_code || "", city: addr.city || "", state: addr.state || undefined, country: addr.country || "" } } : undefined,
        },
      });
      if (error) { ev.paymentFailed({ reason: "fail" }); setMsg(error.message || t.payFailed); }
    } catch (e) {
      ev.paymentFailed({ reason: "fail" });
      setMsg((e as Error).message);
    }
  }

  return (
    <section className={`ck-express${express === "ready" ? "" : express === "none" ? " hidden" : " loading"}`}>
            <p className="ck-express-title">{t.express}</p>
            {express === "loading" && <div className="ck-express-skel"><span /><span /></div>}
            <ExpressCheckoutElement
              onConfirm={onExpressConfirm}
              onReady={({ availablePaymentMethods }) => setExpress(availablePaymentMethods ? "ready" : "none")}
              onClick={({ resolve }) => resolve({
                emailRequired: true,
                phoneNumberRequired: true,
                shippingAddressRequired: true,
                allowedShippingCountries: [...SHIPPING_COUNTRIES],
                shippingRates: [{ id: "free", displayName: t.freeShipping, amount: 0 }],
                lineItems: priced.lines.map((l) => ({ name: l.quantity > 1 ? `${l.quantity} × ${l.name}` : l.name, amount: l.unitAmount * l.quantity })).concat(priced.discount > 0 ? [{ name: t.bundleDiscount(priced.bundle), amount: -priced.discount }] : []),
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
            <div className="ck-or"><span>{t.or}</span></div>
          </section>
  );
}

function CheckoutForm({ cart, priced, lang, t, href }: { cart: Cart; priced: PricedCart; lang: Lang; t: Dict; href: (p: string) => string }) {
  const stripe = useStripe();
  const elements = useElements();
  const [form, setForm] = useState<Form>(EMPTY_FORM);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [sumOpen, setSumOpen] = useState(false);
  const [bottomOpen, setBottomOpen] = useState(false);
  const [touched, setTouched] = useState(false);
  const base = typeof location !== "undefined" ? location.origin : "";
  useEffect(() => {
    const onShow = (e: PageTransitionEvent) => { if (e.persisted) { setBusy(false); setMsg(""); } };
    window.addEventListener("pageshow", onShow);
    return () => window.removeEventListener("pageshow", onShow);
  }, []);

  const set = (k: keyof Form) => (e: { target: { value: string; checked?: boolean; type?: string } }) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const errors = useMemo(() => {
    const e: Partial<Record<keyof Form, string>> = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) e.email = t.emailInvalid;
    return e;
  }, [form, t]);

  // Crée le PaymentIntent côté serveur (montant recalculé depuis le panier) et renvoie son client_secret.
  const createIntent = useCallback(async (d: Details) => {
    const r = await fetch("/api/payment-intent", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ cart, lang, ...d }) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.clientSecret) throw new Error(j.error || t.startFailed);
    return j.clientSecret as string;
  }, [cart, lang, t]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    setTouched(true);
    if (!stripe || !elements) return;
    if (Object.keys(errors).length) {
      const first = document.querySelector(".ck-field.err input") as HTMLElement | null;
      first?.focus();
      setMsg(t.checkRed);
      return;
    }
    setBusy(true); setMsg("");
    try {
      const { error: subErr } = await elements.submit();
      if (subErr) throw new Error(subErr.message || t.checkInfo);
      const addrEl = elements.getElement("address");
      const addr = addrEl ? await addrEl.getValue() : null;
      if (!addr || !addr.complete) throw new Error(t.checkAddr);
      const v = addr.value;
      const name = (v.name || `${v.firstName ?? ""} ${v.lastName ?? ""}`).trim();
      const phone = (v.phone || "").trim();
      const clientSecret = await createIntent({
        email: form.email.trim(), name, phone,
        shipping: { line1: v.address.line1, line2: v.address.line2 || undefined, postal_code: v.address.postal_code, city: v.address.city, state: v.address.state || undefined, country: v.address.country },
      });
      const { error } = await stripe.confirmPayment({
        elements,
        clientSecret,
        confirmParams: {
          return_url: `${base}${lang === "fr" ? "" : "/" + lang}/merci`,
          receipt_email: form.email.trim(),
          payment_method_data: {
            billing_details: {
              name, email: form.email.trim(), phone,
              // Tous les champs doivent être fournis (chaîne vide si absent) car fields.billingDetails = "never".
              address: { line1: v.address.line1 || "", line2: v.address.line2 || "", postal_code: v.address.postal_code || "", city: v.address.city || "", state: v.address.state || "", country: v.address.country || "" },
            },
          },
        },
      });
      if (error) throw new Error(error.message || t.payFailed);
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
      <Summary priced={priced} mobile open={sumOpen} onToggle={() => setSumOpen((o) => !o)} t={t} />
      <div className="ck-cols">
        <form className="ck-main" onSubmit={onSubmit} noValidate>
          <Elements stripe={stripePromise} options={{ mode: "payment", amount: priced.total, currency: "eur", appearance: APPEARANCE, locale: lang }}>
            <ExpressPay priced={priced} createIntent={createIntent} setMsg={setMsg} base={base} t={t} lang={lang} />
          </Elements>

          <section className="ck-sec">
            <h2>{t.contactSec}</h2>
            {F({ k: "email", label: t.email, type: "email", auto: "email" })}
          </section>

          <section className="ck-sec">
            <h2>{t.deliverySec}</h2>
            <AddressElement
              options={{
                mode: "shipping",
                allowedCountries: [...SHIPPING_COUNTRIES],
                defaultValues: { address: { country: DEFAULT_COUNTRY[lang] } },
                display: { name: "split" },
                fields: { phone: "always" },
                validation: { phone: { required: "always" } },
                autocomplete: { mode: "automatic" },
              }}
            />
          </section>

          <section className="ck-sec">
            <h2>{t.shipMethod}</h2>
            <div className="ck-ship">
              <span className="ck-radio" aria-hidden /> <span>{t.freeShipping}</span><b>{t.freeWord}</b>
            </div>
          </section>

          <section className="ck-sec">
            <h2>{t.paymentSec}</h2>
            <p className="ck-muted">{t.secureAll}</p>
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
              <span className="ck-totbar-txt"><b>{t.total}</b><small>{priced.lines.reduce((n, l) => n + l.quantity, 0)} {t.items}</small></span>
              <span className="ck-totbar-price">
                {priced.discount > 0 && <s>{euros(priced.subtotal)}</s>}
                <span><small>EUR</small> <b>{euros(priced.total)}</b></span>
              </span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" style={{ transform: bottomOpen ? "rotate(180deg)" : undefined }}><path d="M6 9l6 6 6-6" /></svg>
            </button>
            {bottomOpen && <div className="ck-sum-drop"><Summary priced={priced} t={t} /></div>}
          </div>

          {msg && <p className="ck-error" role="alert">{msg}</p>}
          <button type="submit" className="ck-btn ck-pay" disabled={busy || !stripe}>
            {busy ? t.paying : `${t.payBtn} ${euros(priced.total)}`}
          </button>
          <p className="ck-consent">{t.consent[0]}<Link href={href("/cgv")} target="_blank">{t.consent[1]}</Link>{t.consent[2]}<Link href={href("/retours")} target="_blank">{t.consent[3]}</Link>{t.consent[4]}</p>
          <p className="ck-secure">{t.secureStripe}</p>
          <p className="ck-links"><Link href={href("/retours")}>{t.refundPolicy}</Link><Link href={href("/livraison")}>{t.shipping}</Link><Link href={href("/confidentialite")}>{t.privacyShort}</Link><Link href={href("/cgv")}>{t.termsShort}</Link></p>
        </form>
        <div className="ck-desktop-sum"><Summary priced={priced} t={t} /></div>
      </div>
    </div>
  );
}
