"use client";

import { useMemo } from "react";
import { TIMELINE_ENTRIES, TIMELINE_ERAS, TIMELINE_SOURCES } from "@/lib/data/timeline";

const css = String.raw`
.chip{display:inline-flex;align-items:center;min-height:32px;padding:0 10px;border-radius:2px;font-size:16px;font-weight:700;text-decoration:none;transition:color .18s ease,background-color .18s ease}
.chip[aria-current="false"]:hover{color:var(--accent-sm) !important}
.tl-row{display:grid;grid-template-columns:minmax(120px,1fr) minmax(0,660px) minmax(0,660px);gap:24px 48px;align-items:start;padding-bottom:110px;scroll-margin-top:170px}
.tl-year{margin:0;font-size:48px;line-height:48px;font-weight:400;white-space:pre-line}
@media (max-width:1100px){.tl-row{grid-template-columns:minmax(0,1fr) minmax(0,1.4fr)}.tl-img{grid-column:1 / -1}}
@media (max-width:640px){.tl-row{grid-template-columns:minmax(0,1fr);padding-bottom:72px}}

.tl-era{scroll-margin-top:170px;padding-top:72px}
.tl-era-h{display:flex;align-items:baseline;flex-wrap:wrap;gap:8px 20px;padding-bottom:28px;border-bottom:1px solid var(--stroke)}
.tl-list{list-style:none;margin:0;padding:0}
.tl-item{display:grid;grid-template-columns:minmax(150px,220px) minmax(0,1fr) minmax(0,320px);gap:16px 48px;align-items:start;padding:36px 0;border-bottom:1px solid var(--stroke)}
.tl-when{margin:0;font-size:26px;line-height:32px;color:var(--accent-sm)}
.tl-body{display:flex;flex-direction:column;gap:14px;max-width:46rem}
.tl-text{margin:0;font-size:18px;font-weight:500;line-height:29px;color:var(--text)}
.tl-cite{margin:0;padding-left:12px;border-left:2px solid var(--stroke);font-size:13px;font-style:italic;line-height:20px;color:var(--muted)}
.tl-cite-l{font-style:normal;font-weight:700;letter-spacing:.08em;text-transform:uppercase;font-size:11px;color:var(--label);margin-right:4px}
.tl-pic img{display:block;width:100%;aspect-ratio:4 / 3;object-fit:cover}
@media (max-width:1100px){.tl-item{grid-template-columns:minmax(120px,160px) minmax(0,1fr)}.tl-pic{grid-column:2}.tl-pic img{max-width:360px}}
@media (max-width:640px){.tl-item{grid-template-columns:minmax(0,1fr)}.tl-pic{grid-column:auto}}

/* Scroll-spy: the period chip lights while its period crosses a line a third of the way down the screen */
@supports (timeline-scope: --a) and (animation-timeline: view()){
  html{timeline-scope:--tl-first,--tl-project,--tl-after,--tl-own,--tl-today}
  .tl-era-first{view-timeline-name:--tl-first;view-timeline-inset:34% 65%}
  .chip-first{animation:chipOn linear;animation-timeline:--tl-first}
  .tl-era-project{view-timeline-name:--tl-project;view-timeline-inset:34% 65%}
  .chip-project{animation:chipOn linear;animation-timeline:--tl-project}
  .tl-era-after{view-timeline-name:--tl-after;view-timeline-inset:34% 65%}
  .chip-after{animation:chipOn linear;animation-timeline:--tl-after}
  .tl-era-own{view-timeline-name:--tl-own;view-timeline-inset:34% 65%}
  .chip-own{animation:chipOn linear;animation-timeline:--tl-own}
  .tl-era-today{view-timeline-name:--tl-today;view-timeline-inset:34% 65%}
  .chip-today{animation:chipOn linear;animation-timeline:--tl-today}
  @keyframes chipOn{from,to{background:#B45115;color:#FFFFFF}}
}
`;

export default function TimelinePage() {
  const chips = useMemo(
    () => TIMELINE_ERAS.map((r) => ({ id: r.id, label: r.span.replace(" to ", "–"), name: r.name, href: "#era-" + r.id, cls: "chip-" + r.id })),
    [],
  );
  const eras = useMemo(
    () =>
      TIMELINE_ERAS.map((r, ri) => ({
        id: "era-" + r.id, cls: "tl-era tl-era-" + r.id, name: r.name, span: r.span, num: String(ri + 1).padStart(2, "0"),
        entries: TIMELINE_ENTRIES.filter((e) => e.era === r.id).map((e) => ({
          year: e.year, text: e.text,
          hasImg: !!e.img, img: e.img, alt: e.alt,
          cite: e.src.map((n) => TIMELINE_SOURCES[n]).join("; "),
          citeLabel: e.src.length > 1 ? "Sources" : "Source",
        })),
      })),
    [],
  );

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {/* PAGE HEAD */}
      <section style={{ background: "var(--bg)", padding: "115px clamp(16px, 4.7vw, 91px) 96px" }}>
        <h1 className="serif" style={{ margin: 0, fontSize: "clamp(44px, 5vw, 72px)", fontWeight: 500, lineHeight: 1.17, maxWidth: 877 }}>From rubble to a living city</h1>
        <p style={{ margin: "16px 0 0", maxWidth: "40rem", fontSize: 24, fontWeight: 500, lineHeight: "32px", color: "var(--muted)" }}>From the first contact between Nepal and Germany in 1958 to the exhibition in 2027, with the source for every entry.</p>
      </section>

      {/* ERA CHIPS */}
      <nav aria-label="Periods" className="scrollx" style={{ position: "sticky", top: 101, zIndex: 20, background: "var(--bg)", borderTop: "1px solid var(--stroke)", borderBottom: "1px solid var(--stroke)" }}>
        <ul style={{ listStyle: "none", margin: 0, padding: "10px clamp(16px, 4.2vw, 80px)", display: "flex", gap: 8, whiteSpace: "nowrap" }}>
          {chips.map((k) => (
            <li key={k.id}>
              <a className={`chip ${k.cls}`} href={k.href} title={k.name} style={{ background: "transparent", color: "var(--text)" }}>{k.label}</a>
            </li>
          ))}
        </ul>
      </nav>

      {/* ENTRIES */}
      <section aria-label="Timeline" style={{ background: "var(--bg)", padding: "24px clamp(16px, 4.2vw, 80px) 140px" }}>
        {eras.map((r) => (
          <div key={r.id} id={r.id} className={r.cls}>
            <header className="tl-era-h">
              <p className="mono" style={{ margin: 0, fontSize: 14, color: "var(--accent-sm)" }}>{r.num}</p>
              <h2 className="serif" style={{ margin: 0, fontSize: 36, fontWeight: 600, lineHeight: 1.15 }}>{r.name}</h2>
              <p style={{ margin: 0, fontSize: 16, color: "var(--muted)" }}>{r.span}</p>
            </header>
            <ol className="tl-list">
              {r.entries.map((e, i) => (
                <li key={i} className="tl-item reveal">
                  <p className="news tl-when">{e.year}</p>
                  <div className="tl-body">
                    <p className="tl-text">{e.text}</p>
                    <p className="tl-cite"><b className="tl-cite-l">{e.citeLabel}</b> {e.cite}</p>
                  </div>
                  <div className="tl-pic">
                    {e.hasImg && <img src={e.img} alt={e.alt} loading="lazy" />}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </section>
    </>
  );
}
