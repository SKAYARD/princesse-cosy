import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <div className="pcp"><Header /></div>
      <div className="pc4"><div className="pg">
        <a className="bk" href="/">‹ Retour à la boutique</a>
        <h1>Page introuvable</h1>
        <div className="card">Cette page n&apos;existe pas ou a été déplacée. Revenez à la boutique pour découvrir nos peignoirs chauffants.</div>
      </div></div>
      <Footer />
    </>
  );
}
