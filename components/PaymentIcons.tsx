function Badge({ bg, fg, label, w = 60 }: { bg: string; fg: string; label: string; w?: number }) {
  return (
    <svg viewBox={`0 0 ${w} 38`} width={w * 0.63} height="24" role="img" aria-label={label}>
      <rect width={w} height="38" rx="4" fill={bg} />
      <text x="50%" y="24" textAnchor="middle" fontFamily="Figtree,Arial,sans-serif" fontWeight="800" fontSize="13" fill={fg} letterSpacing=".3">{label}</text>
    </svg>
  );
}
export function PaymentIcons() {
  return (
    <>
      <Badge bg="#1a1f71" fg="#fff" label="VISA" />
      <svg viewBox="0 0 60 38" width="38" height="24" role="img" aria-label="Mastercard"><rect width="60" height="38" rx="4" fill="#111" /><circle cx="24" cy="19" r="10" fill="#eb001b" /><circle cx="36" cy="19" r="10" fill="#f79e1b" fillOpacity=".92" /></svg>
      <Badge bg="#0a6ba8" fg="#fff" label="AMEX" />
      <Badge bg="#1b3d6e" fg="#fff" label="CB" w={48} />
      <Badge bg="#000" fg="#fff" label="Apple Pay" w={72} />
      <Badge bg="#fff" fg="#3c4043" label="G Pay" />
    </>
  );
}
