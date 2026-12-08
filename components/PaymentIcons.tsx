/** Logos officiels (paquet open source payment-icons, licence MPL-2.0). */
const ICONS = [
  { src: "/pay/visa.svg", alt: "Visa" },
  { src: "/pay/mastercard.svg", alt: "Mastercard" },
  { src: "/pay/amex.svg", alt: "American Express" },
  { src: "/pay/maestro.svg", alt: "Maestro" },
];
export function PaymentIcons() {
  return (
    <>
      {ICONS.map((i) => <img key={i.src} src={i.src} alt={i.alt} width={38} height={24} loading="lazy" style={{ height: 24, width: "auto", borderRadius: 4 }} />)}
    </>
  );
}
