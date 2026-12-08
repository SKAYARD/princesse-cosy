/** Logos de paiement (paquets open source payment-icons MPL-2.0 et simple-icons CC0). */
const ICONS = [
  { src: "/pay/visa.svg", alt: "Visa" },
  { src: "/pay/mastercard.svg", alt: "Mastercard" },
  { src: "/pay/amex.svg", alt: "American Express" },
  { src: "/pay/maestro.svg", alt: "Maestro" },
  { src: "/pay/applepay.svg", alt: "Apple Pay" },
  { src: "/pay/googlepay.svg", alt: "Google Pay" },
  { src: "/pay/paypal.svg", alt: "PayPal" },
  { src: "/pay/klarna.svg", alt: "Klarna" },
];
export function PaymentIcons() {
  return (
    <>
      {ICONS.map((i) => <img key={i.src} src={i.src} alt={i.alt} width={38} height={24} loading="lazy" style={{ height: 24, width: "auto", borderRadius: 4 }} />)}
    </>
  );
}
