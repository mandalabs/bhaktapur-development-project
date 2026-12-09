"use client";

import Link from "next/link";

const css = String.raw`
.pt-org{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px}
@media (max-width:1000px){.pt-org{grid-template-columns:minmax(0,1fr)}}
.pt-card{border:1px solid var(--stroke);display:flex;flex-direction:column}
.pt-logo{height:180px;background:#FFFFFF;display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box}
.pt-logo img{max-height:110px;max-width:80%;object-fit:contain;display:block}
.pt-body{padding:28px;display:flex;flex-direction:column;gap:14px;flex:1 1 auto}
.pt-years{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));border-top:1px solid var(--stroke)}
.pt-years > div{padding:24px 20px 0 0;border-right:1px solid var(--stroke);margin-right:20px}
.pt-years > div:last-child{border-right:0}
@media (max-width:1000px){.pt-years{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media (max-width:600px){.pt-years{grid-template-columns:repeat(2,minmax(0,1fr))}}
.pt-local{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;border-top:1px solid var(--stroke)}
.pt-local > div{padding:28px 24px 28px 0}
@media (max-width:1000px){.pt-local{grid-template-columns:repeat(2,minmax(0,1fr))}}
/* Horizontal timeline: one line, a dot per year, everything below it */
.pt-years{position:relative;border-top:0;gap:0 24px;padding-top:0}
.pt-years:before{content:"";position:absolute;left:0;right:0;top:7px;height:2px;background:var(--stroke)}
.pt-years > div{position:relative;border-right:0 !important;margin-right:0 !important;padding:40px 0 0 !important}
.pt-years > div:before{content:"";position:absolute;left:0;top:0;width:16px;height:16px;border-radius:50%;background:var(--bg);border:2px solid var(--accent-sm);box-sizing:border-box}
.pt-years > div:last-child:before{background:var(--accent-sm)}
@media (max-width:1000px){.pt-years{row-gap:40px}.pt-years:before{display:none}}
`;

type Org = { role: string; name: string; logo: string; logoAlt: string; logoNote: string; text: string; person: string };

const ORGS: Org[] = [
  { role: "Host city", name: "Bhaktapur Municipality", logo: "", logoAlt: "", logoNote: "[Bhaktapur Municipality logo]",
    text: "Since the project ended in 1986, the Municipality has led the city’s own repair work, and it led the rebuilding after the 2015 earthquake. The Story Brick laid at the opening stays in its care.",
    person: "Mayor Sunil Prajapati · Deputy Mayor Rajani Joshi" },
  { role: "Co-organiser", name: "Embassy of the Federal Republic of Germany", logo: "", logoAlt: "", logoNote: "[Embassy of Germany logo]",
    text: "Nepal and Germany established diplomatic relations in 1958 and began development cooperation in 1961. The Embassy opened in Kathmandu in 1963.",
    person: "Ambassador Udo Eugen Volz" },
  { role: "Co-organiser", name: "GIZ", logo: "/images/196e227ea9710dbe99be64c4cc30628c.png", logoAlt: "German cooperation, implemented by GIZ", logoNote: "",
    text: "Deutsche Gesellschaft für Internationale Zusammenarbeit works in Nepal as part of German Development Cooperation, today on energy, sustainable economic development and health.",
    person: "Country Representative Paulina Campos" },
];

const YEARS = [
  { y: "1958", t: "Nepal and Germany establish diplomatic relations" },
  { y: "1961", t: "Development cooperation begins" },
  { y: "1963", t: "The Embassy opens in Kathmandu. Financial cooperation through KfW begins" },
  { y: "1970", t: "A wedding gift restores the Pujari Math" },
  { y: "1974", t: "The Bhaktapur Development Project begins" },
  { y: "1986", t: "The project ends. Bhaktapur carries on" },
];

const LOCALS = [
  { name: "Artisans of Bhaktapur", text: "The masons, carpenters and carvers who have repaired this city since 1986." },
  { name: "Fifteen community schools", text: "Thirty students in grades 8 to 10 painted the city they want in 2037." },
  { name: "The jury", text: "A local artist, a heritage professional and a teacher chose the ten paintings on show." },
  { name: "Alliance Asia Nepal and Business Advantage", text: "Content and communications for the exhibition." },
];

export default function PartnersPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <section style={{ background: "var(--bg)", padding: "100px clamp(16px, 4.2vw, 80px) 56px" }}>
        <p style={{ margin: "0 0 16px", fontSize: 18, fontStyle: "italic", fontWeight: 500, textTransform: "uppercase", color: "var(--muted)" }}>Organisers · Local partners · Media</p>
        <h1 className="serif" style={{ margin: 0, fontSize: "clamp(48px, 4.4vw, 64px)", fontWeight: 700, lineHeight: 1.1 }}>Partners</h1>
        <p style={{ margin: "20px 0 0", maxWidth: "48rem", fontSize: 22, fontWeight: 500, lineHeight: "32px", color: "var(--muted)" }}>This exhibition is organised by Bhaktapur Municipality and German Development Cooperation in Nepal, working with local partners.</p>
      </section>

      {/* ORGANISERS */}
      <section aria-labelledby="org-h" style={{ background: "var(--bg)", padding: "0 clamp(16px, 4.2vw, 80px) 100px" }}>
        <h2 id="org-h" style={{ margin: "0 0 28px", fontSize: 16, fontWeight: 700, letterSpacing: ".02em", textTransform: "uppercase", color: "var(--label)" }}>The organisers</h2>
        <div className="pt-org">
          {ORGS.map((o) => (
            <article key={o.name} className="pt-card reveal">
              <div className="pt-logo">
                {o.logo ? (
                  <img src={o.logo} alt={o.logoAlt} />
                ) : (
                  <span style={{ fontSize: 14, color: "#6B6B6B", textAlign: "center" }}>{o.logoNote}</span>
                )}
              </div>
              <div className="pt-body">
                <p style={{ margin: 0, fontSize: 13, fontWeight: 700, letterSpacing: ".04em", textTransform: "uppercase", color: "var(--accent-sm)" }}>{o.role}</p>
                <h3 className="serif" style={{ margin: 0, fontSize: 28, fontWeight: 600, lineHeight: 1.2 }}>{o.name}</h3>
                <p style={{ margin: 0, fontSize: 17, lineHeight: "26px", color: "var(--body)" }}>{o.text}</p>
                <p style={{ margin: "auto 0 0", paddingTop: 12, fontSize: 14, color: "var(--muted)" }}>{o.person}</p>
              </div>
            </article>
          ))}
        </div>
        <p style={{ margin: "20px 0 0", fontSize: 14, color: "var(--muted)" }}>German Development Cooperation in Nepal brings together GIZ, KfW, PTB and the German Embassy.</p>
      </section>

      {/* PARTNERSHIP YEARS */}
      <section aria-labelledby="yrs-h" style={{ background: "var(--bg)", padding: "0 clamp(16px, 4.2vw, 80px) 100px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "24px 80px", alignItems: "end", marginBottom: 40 }}>
          <h2 id="yrs-h" className="serif" style={{ margin: 0, fontSize: 40, fontWeight: 700, lineHeight: 1.2, color: "var(--accent)" }}>Nepal and Germany since 1958</h2>
          <p style={{ margin: 0, fontSize: 18, fontWeight: 500, lineHeight: "28px", color: "var(--body)" }}>In June 2026 the two governments agreed a further EUR 37.6 million in technical and financial cooperation for 2026 and 2027, focused on energy, sustainable economic development and health.</p>
        </div>
        <div className="pt-years">
          {YEARS.map((y) => (
            <div key={y.y}>
              <p className="serif" style={{ margin: "0 0 10px", fontSize: 30, fontWeight: 600, color: "var(--accent-sm)" }}>{y.y}</p>
              <p style={{ margin: 0, fontSize: 15, lineHeight: "22px", color: "var(--body)" }}>{y.t}</p>
            </div>
          ))}
        </div>
        <Link className="btn" href="/timeline" style={{ marginTop: 40, background: "var(--btn-bg)", color: "var(--btn-fg)" }}>
          See the full timeline{" "}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9" /></svg>
        </Link>
      </section>

      {/* LOCAL PARTNERS */}
      <section aria-labelledby="loc-h" style={{ background: "var(--bg)", padding: "0 clamp(16px, 4.2vw, 80px) 100px" }}>
        <h2 id="loc-h" className="serif" style={{ margin: "0 0 32px", fontSize: 40, fontWeight: 700, lineHeight: 1.2, color: "var(--accent)" }}>Working with Bhaktapur</h2>
        <div className="pt-local">
          {LOCALS.map((l) => (
            <div key={l.name}>
              <h3 style={{ margin: "0 0 8px", fontSize: 18, fontWeight: 700, lineHeight: "26px" }}>{l.name}</h3>
              <p style={{ margin: 0, fontSize: 16, lineHeight: "24px", color: "var(--body)" }}>{l.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
