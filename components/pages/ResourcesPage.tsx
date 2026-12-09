"use client";

import { useState } from "react";
import Link from "next/link";
import { useSite } from "@/lib/site";
import { NEWS, NEWS_TABS, PUBS, type NewsFilter, type Publication } from "@/lib/data/resources";

const css = String.raw`
.jump{display:inline-flex;align-items:center;gap:8px;min-height:40px;padding:0 16px;border:1px solid var(--stroke);font-size:15px;font-weight:700;text-decoration:none;color:var(--text);transition:color .18s ease,border-color .18s ease}
.jump:hover{color:var(--accent-sm);border-color:var(--accent-sm)}
.pub-grid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:56px 32px}
@media (max-width:1200px){.pub-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:600px){.pub-grid{grid-template-columns:minmax(0,1fr)}}
.pub-card{display:flex;flex-direction:column}
.pub-cover{aspect-ratio:4 / 5;background:var(--bg2);display:flex;align-items:center;justify-content:center;padding:28px;box-sizing:border-box;overflow:hidden}
.pub-cover img{max-width:100%;max-height:100%;object-fit:contain;display:block;box-shadow:0 10px 30px rgba(0,0,0,.35);transition:transform .4s ease}
.pub-card:hover .pub-cover img{transform:translateY(-4px)}
.pub-blank{width:72%;aspect-ratio:3 / 4;background:#8E3A12;display:flex;flex-direction:column;justify-content:flex-end;gap:8px;padding:18px;box-sizing:border-box;box-shadow:0 10px 30px rgba(0,0,0,.35);background-image:repeating-linear-gradient(0deg,rgba(0,0,0,.18) 0 1px,transparent 1px 14px),repeating-linear-gradient(90deg,rgba(0,0,0,.12) 0 1px,transparent 1px 30px)}
.pub-meta{margin:16px 0 0;font-size:12px;font-style:italic;font-weight:500;letter-spacing:.02em;text-transform:uppercase;color:var(--muted)}
.pub-title{margin:4px 0 2px;font-size:28px;font-weight:600;line-height:1.15;color:var(--accent)}
.pub-sub{margin:0 0 8px;font-size:15px;font-weight:500;color:var(--text)}
.pub-desc{margin:0;font-size:15px;line-height:23px;color:var(--muted)}
.pub-foot{display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-top:14px;padding-top:12px;border-top:1px solid var(--stroke);font-size:13px;color:var(--muted)}
.ntab{font:inherit;font-size:15px;font-weight:700;min-height:40px;padding:0 16px;border:1px solid;cursor:pointer;transition:color .18s ease,border-color .18s ease}
.ntab[aria-pressed="false"]:hover{color:var(--accent-sm) !important;border-color:var(--accent-sm) !important}
.news-row{display:grid;grid-template-columns:160px minmax(0,1fr) auto;gap:16px 48px;align-items:start;padding:36px 0;border-bottom:1px solid var(--stroke)}
.news-date{margin:0}
.news-side{display:flex;flex-direction:column;align-items:flex-end;gap:12px}
.news-pill{font-size:12px;font-weight:700;padding:4px 10px;background:#B45115;color:#FFFFFF}
@media (max-width:760px){.news-row{grid-template-columns:minmax(0,1fr)}.news-side{align-items:flex-start;flex-direction:row}}
.pr-row{display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px 24px;padding:18px 0;border-bottom:1px solid var(--stroke)}

/* Ozeum-style layout */
.oz-head{display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px;margin-bottom:56px}
.oz-kicker{margin:0;font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:var(--muted);text-align:center}
.oz-title{margin:0;font-size:clamp(44px,4vw,60px);font-weight:500;line-height:1.05;color:var(--text)}
.oz-rule{display:block;width:56px;height:2px;background:var(--accent-sm);margin-top:8px}
.oz-feature{display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,1fr);align-items:center;margin-bottom:96px}
.oz-feature-art{background:var(--bg2);aspect-ratio:5 / 4;display:flex;align-items:center;justify-content:center;padding:48px;box-sizing:border-box}
.oz-feature-art img{max-height:100%;max-width:70%;object-fit:contain;box-shadow:0 18px 40px rgba(0,0,0,.4)}
.oz-feature-box{background:var(--bg);border:1px solid var(--stroke);margin-left:-80px;padding:48px;display:flex;flex-direction:column;gap:16px;position:relative}
@media (max-width:900px){.oz-feature{grid-template-columns:minmax(0,1fr)}.oz-feature-box{margin:-40px 16px 0}}
.oz-dl{display:grid;grid-template-columns:110px 1fr;gap:8px 16px;margin:8px 0 0;padding-top:16px;border-top:1px solid var(--stroke);font-size:14px}
.oz-dl dt{color:var(--label);text-transform:uppercase;letter-spacing:.12em;font-size:12px;font-weight:700;padding-top:2px}
.oz-dl dd{margin:0}
.oz-shelf{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:56px 40px}
@media (max-width:1000px){.oz-shelf{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:600px){.oz-shelf{grid-template-columns:minmax(0,1fr)}}
.oz-book{display:flex;flex-direction:column;align-items:center;text-align:center;gap:10px}
.oz-book-art{width:100%;aspect-ratio:1 / 1;background:var(--bg2);display:flex;align-items:center;justify-content:center;padding:44px;box-sizing:border-box;margin-bottom:14px;overflow:hidden}
.oz-book-art img{max-width:72%;max-height:100%;object-fit:contain;box-shadow:0 14px 32px rgba(0,0,0,.4);transition:transform .4s ease}
.oz-book:hover .oz-book-art img{transform:translateY(-6px)}
.oz-status{margin:4px 0 0;font-size:13px;font-weight:500}
.oz-tab{font:inherit;font-size:13px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;background:none;border:0;border-bottom:2px solid transparent;padding:10px 2px;min-height:44px;cursor:pointer;transition:color .18s ease}
.oz-tab:hover{color:var(--accent-sm) !important}
.oz-events{list-style:none;margin:0;padding:0;border-top:1px solid var(--stroke)}
.oz-event{display:grid;grid-template-columns:150px 220px minmax(0,1fr) auto;gap:20px 40px;align-items:center;padding:32px 0;border-bottom:1px solid var(--stroke)}
.oz-date{margin:0;display:flex;flex-direction:column;align-items:flex-start;border-right:1px solid var(--stroke);padding-right:20px}
.oz-day{font-size:64px;font-weight:500;line-height:1;color:var(--accent-sm)}
.oz-month{margin-top:6px;font-size:12px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}
.oz-thumb{aspect-ratio:3 / 2;overflow:hidden;background:var(--bg)}
.oz-thumb img{width:100%;height:100%;object-fit:cover;display:block;transition:transform .5s ease}
.oz-event:hover .oz-thumb img{transform:scale(1.06)}
.oz-more{display:inline-flex;align-items:center;gap:8px;min-height:44px;font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--text);text-decoration:none;border-bottom:1px solid var(--stroke);transition:color .18s ease}
.oz-more:hover{color:var(--accent-sm)}
@media (max-width:1000px){.oz-event{grid-template-columns:110px minmax(0,1fr)}.oz-thumb{display:none}.oz-more{grid-column:2}}
.oz-press{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(300px,1fr);gap:48px 64px;align-items:start}
@media (max-width:900px){.oz-press{grid-template-columns:minmax(0,1fr)}}
.oz-media{background:#8E3A12;padding:40px;display:flex;flex-direction:column;gap:10px}

/* Publications and news, side by side */
.rs-two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);padding:100px clamp(16px,4.2vw,80px) 110px;background:var(--bg)}
.rs-two > section{padding:0 !important;background:transparent !important;min-width:0}
.rs-two > section:first-child{padding-right:56px !important}
.rs-two > section + section{padding-left:56px !important;border-left:1px solid var(--stroke)}
.rs-two .oz-head{align-items:flex-start;text-align:left;margin-bottom:40px}
.rs-two .oz-kicker{text-align:left}
.rs-two .oz-title{font-size:clamp(38px,3.2vw,52px)}
.rs-two .oz-feature{grid-template-columns:minmax(0,1fr);margin-bottom:56px}
.rs-two .oz-feature-art{aspect-ratio:16 / 10;padding:32px}
.rs-two .oz-feature-box{margin:-48px 24px 0;padding:32px}
.rs-two .oz-feature-box h3{font-size:36px !important}
.rs-two .oz-shelf{grid-template-columns:repeat(3,minmax(0,1fr));gap:40px 24px}
.rs-two .oz-book-art{padding:22px;margin-bottom:8px}
.rs-two .oz-book h3{font-size:22px !important}
.rs-two [role="group"]{justify-content:flex-start !important;margin:-8px 0 32px !important}
.rs-two .oz-event{grid-template-columns:104px minmax(0,1fr) 140px;gap:12px 24px;align-items:start;padding:28px 0}
.rs-two .oz-date{grid-column:1;grid-row:1 / span 2;padding-right:12px}
.rs-two .oz-day{font-size:40px}
.rs-two .oz-thumb{grid-column:3;grid-row:1;display:block}
.rs-two .oz-event > div:not(.oz-thumb){grid-column:2;grid-row:1}
.rs-two .oz-event h3{font-size:24px !important}
.rs-two .oz-more{grid-column:2;grid-row:2;justify-self:start}
@media (max-width:1100px){.rs-two{grid-template-columns:minmax(0,1fr)}.rs-two > section:first-child{padding-right:0 !important;padding-bottom:80px !important}.rs-two > section + section{padding-left:0 !important;padding-top:80px !important;border-left:0;border-top:1px solid var(--stroke)}}
@media (max-width:600px){.rs-two .oz-shelf{grid-template-columns:minmax(0,1fr)}.rs-two .oz-event{grid-template-columns:84px minmax(0,1fr)}.rs-two .oz-thumb{display:none}}
`;

const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);

export default function ResourcesPage() {
  const { c } = useSite();
  const [newsFilter, setNewsFilter] = useState<NewsFilter>("all");

  const statusColor = (b: Publication) => (b.soon ? c.accentSm : c.muted);
  const feat = PUBS[2];
  const shelf = [PUBS[0], PUBS[1], PUBS[3]];
  const news = NEWS.filter((n) => newsFilter === "all" || n.kind === newsFilter);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <h1 style={{ position: "absolute", width: 1, height: 1, margin: -1, padding: 0, overflow: "hidden", clip: "rect(0 0 0 0)", whiteSpace: "nowrap", border: 0 }}>Resources</h1>

      {/* PUBLICATIONS + NEWS, side by side */}
      <div className="rs-two">
        <section id="publications" aria-labelledby="pub-h" style={{ background: "var(--bg)", padding: "100px clamp(16px, 4.2vw, 80px) 110px", scrollMarginTop: 110 }}>
          <div className="oz-head">
            <p className="oz-kicker">From the archive to the exhibition</p>
            <h2 id="pub-h" className="corm oz-title">Publications</h2>
            <span className="oz-rule" aria-hidden="true" />
          </div>

          <article className="oz-feature reveal" aria-labelledby="feat-h">
            <div className="oz-feature-art">
              <img src={feat.cover} alt={feat.alt} />
            </div>
            <div className="oz-feature-box">
              <p className="oz-kicker" style={{ textAlign: "left" }}>{feat.meta}</p>
              <h3 id="feat-h" className="corm" style={{ margin: 0, fontSize: 46, fontWeight: 500, lineHeight: 1.05, color: "var(--accent)" }}>{feat.title}</h3>
              <p style={{ margin: 0, fontSize: 18, fontWeight: 500, lineHeight: "26px" }}>{feat.sub}</p>
              <p style={{ margin: 0, fontSize: 16, lineHeight: "26px", color: "var(--muted)" }}>{feat.text}</p>
              <dl className="oz-dl">
                <dt>Language</dt><dd>{feat.lang}</dd>
                <dt>Download</dt><dd style={{ color: statusColor(feat) }}>{feat.status}</dd>
              </dl>
            </div>
          </article>

          <ul className="oz-shelf">
            {shelf.map((b) => (
              <li key={b.title} className="oz-book reveal">
                <div className="oz-book-art">
                  {b.cover ? (
                    <img src={b.cover} alt={b.alt} />
                  ) : (
                    <span className="pub-blank">
                      <span className="serif" style={{ fontSize: 24, fontWeight: 600, lineHeight: 1.15, color: "#FFFFFF" }}>Every Brick Tells a Story</span>
                      <span style={{ fontSize: 13, color: "#E6D9C8" }}>Exhibition booklet</span>
                    </span>
                  )}
                </div>
                <p className="oz-kicker">{b.meta}</p>
                <h3 className="corm" style={{ margin: 0, fontSize: 30, fontWeight: 500, lineHeight: 1.12 }}>{b.title}</h3>
                <p style={{ margin: 0, fontSize: 15, lineHeight: "23px", color: "var(--muted)" }}>{b.sub}</p>
                <p className="oz-status" style={{ color: statusColor(b) }}>{b.lang} · {b.status}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* NEWS AND UPDATES */}
        <section id="news" aria-labelledby="news-h" style={{ background: "var(--bg2)", padding: "100px clamp(16px, 4.2vw, 80px) 110px", scrollMarginTop: 110 }}>
          <div className="oz-head">
            <p className="oz-kicker">What is happening, and when</p>
            <h2 id="news-h" className="corm oz-title">News &amp; updates</h2>
            <span className="oz-rule" aria-hidden="true" />
          </div>
          <div role="group" aria-label="Show" style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 28, margin: "-8px 0 48px" }}>
            {NEWS_TABS.map((t) => {
              const on = t.id === newsFilter;
              return (
                <button key={t.id} type="button" className="oz-tab" onClick={() => setNewsFilter(t.id)} aria-pressed={on} style={{ color: on ? c.accentSm : c.text, borderBottomColor: on ? c.accentSm : "transparent" }}>{t.label}</button>
              );
            })}
          </div>
          <ol className="oz-events">
            {news.map((n) => (
              <li key={n.title} className="oz-event">
                <p className="oz-date"><span className="corm oz-day">{n.day}</span><span className="oz-month">{n.month}</span></p>
                <div className="oz-thumb"><img src={n.img} alt="" loading="lazy" /></div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8, minWidth: 0 }}>
                  <span className="oz-kicker" style={{ textAlign: "left", color: "var(--accent-sm)" }}>{n.tag}</span>
                  <h3 className="corm" style={{ margin: 0, fontSize: 30, fontWeight: 500, lineHeight: 1.15 }}>{n.title}</h3>
                  <p style={{ margin: 0, fontSize: 16, lineHeight: "25px", color: "var(--muted)" }}>{n.text}</p>
                </div>
                {n.href.startsWith("/") ? (
                  <Link className="oz-more" href={n.href}>{n.cta} <ArrowRight /></Link>
                ) : (
                  <a className="oz-more" href={n.href}>{n.cta} <ArrowRight /></a>
                )}
              </li>
            ))}
          </ol>
        </section>
      </div>

      {/* PRESS */}
      <section aria-labelledby="press-h" style={{ background: "var(--bg)", padding: "100px clamp(16px, 4.2vw, 80px) 120px" }}>
        <div className="oz-press">
          <div>
            <p className="oz-kicker" style={{ textAlign: "left" }}>For journalists</p>
            <h2 id="press-h" className="corm" style={{ margin: "6px 0 28px", fontSize: 44, fontWeight: 500, lineHeight: 1.1 }}>Press releases</h2>
            <ul style={{ listStyle: "none", margin: 0, padding: 0, borderTop: "1px solid var(--stroke)" }}>
              <li className="pr-row"><span className="corm" style={{ fontSize: 24, fontWeight: 500 }}>The exhibition announced, with the painting competition</span><span className="mono" style={{ fontSize: 13, color: "var(--muted)" }}>Publishing 30 December 2026</span></li>
              <li className="pr-row"><span className="corm" style={{ fontSize: 24, fontWeight: 500 }}>The opening at Bhaktapur Durbar Square</span><span className="mono" style={{ fontSize: 13, color: "var(--muted)" }}>Publishing 20 January 2027</span></li>
            </ul>
          </div>
          <aside aria-labelledby="media-h" className="oz-media">
            <p className="oz-kicker" style={{ textAlign: "left", color: "#E6D9C8" }}>Media contact</p>
            <h3 id="media-h" className="corm" style={{ margin: 0, fontSize: 32, fontWeight: 500, lineHeight: 1.15, color: "#FFFFFF" }}>Milu Shree Shakya Maskey</h3>
            <p style={{ margin: 0, fontSize: 15, lineHeight: "22px", color: "#F3E3D3" }}>Senior Advisor, Gender and Public Relations<br />GIZ Office Kathmandu</p>
            <span style={{ display: "block", height: 1, background: "rgba(255,255,255,.3)", margin: "8px 0" }} />
            <a href="tel:+97715423228" style={{ fontSize: 16, color: "#FFFFFF", textDecoration: "none" }}>+977 1 5423228</a>
            <a href="mailto:milu.shakya@giz.de" style={{ fontSize: 16, color: "#FFFFFF" }}>milu.shakya@giz.de</a>
          </aside>
        </div>
      </section>
    </>
  );
}
