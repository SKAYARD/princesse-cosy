"use client";
import { useState } from "react";
import { getContent } from "@/lib/content";
import { useLang } from "@/lib/lang-context";

function Stars({ n, of }: { n: number; of: string }) { return <span className="st" aria-label={`${n} ${of}`}>{"★".repeat(n)}{"☆".repeat(5 - n)}</span>; }

export function Reviews() {
  const { lang, t, href } = useLang();
  const { QUOTES, REVIEWS, REVIEW_STATS } = getContent(lang);
  const [all, setAll] = useState(false);
  const [lb, setLb] = useState<string | null>(null);
  const odd = QUOTES.filter((_, i) => i % 2 === 0), even = QUOTES.filter((_, i) => i % 2 === 1);
  const Quote = ({ q, hidden }: { q: { text: string; author: string }; hidden?: boolean }) => (
    <div className="qt" aria-hidden={hidden}><span className="st">★★★★★</span><b>« {q.text} »</b><small>{q.author} · {t.verifiedBuyer}</small></div>
  );
  return (
    <>
      <section className="pcr" id="pcz-avis"><div className="rw">
        <div className="rhd"><span className="st">★★★★★</span> {REVIEW_STATS.avg} · {REVIEW_STATS.total} {t.reviewsWord}</div>
        <h2>{t.reviewsTitle}</h2>
        <p className="rsb">{REVIEW_STATS.sub}</p>
        <a className="wr" href={href("/contact")}>★ {t.writeReview}</a>
        <div className="rph">
          {REVIEWS.filter((r) => r.image).map((r) => (
            <button type="button" key={r.image} onClick={() => setLb(r.image!)}><img src={r.image!.replace(".webp", "-sm.webp")} loading="lazy" alt={r.name} /></button>
          ))}
        </div>
        <div className="rsm">
          <div className="l"><div className="bg">{REVIEW_STATS.avg}</div><span className="st">★★★★★</span><small>{REVIEW_STATS.total} {t.reviewsWord}</small></div>
          <div>
            {REVIEW_STATS.bars.map((v, i) => (
              <div className="rbr" key={i}><span>{5 - i}★</span><i><b style={{ width: `${v}%` }} /></i><span>{v} %</span></div>
            ))}
          </div>
        </div>
        <div className="mq"><div>{odd.map((q, i) => <Quote q={q} key={i} />)}{odd.map((q, i) => <Quote q={q} key={`b${i}`} hidden />)}</div></div>
        <div className="mq r2"><div>{even.map((q, i) => <Quote q={q} key={i} />)}{even.map((q, i) => <Quote q={q} key={`b${i}`} hidden />)}</div></div>
        <div className="rv">
          {REVIEWS.map((r, i) => (
            <article key={i} hidden={!all && i >= 8}>
              {r.image && <button type="button" className="img" onClick={() => setLb(r.image!)}><img src={r.image} loading="lazy" alt={r.name} /></button>}
              <div className="bd">
                <div className="nm">{r.name}<i>✓</i><span>{t.verified} · {r.city}</span></div>
                <div className="dt">{r.date}</div>
                <Stars n={r.rating} of={t.outOf5} />
                <p>{r.text}</p>
                <div className="md">{r.model}</div>
              </div>
            </article>
          ))}
        </div>
        {!all && <button type="button" className="ob" onClick={() => setAll(true)}>{t.moreReviews}</button>}
        <a className="ob" href={href("/contact")}>{t.writeReview}</a>
      </div></section>
      <div className={`pcr-lb${lb ? " on" : ""}`} onClick={() => setLb(null)}>{lb && <img src={lb} alt="" />}</div>
    </>
  );
}
