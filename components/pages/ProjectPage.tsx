"use client";

const css = String.raw`
.stats{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}
.stats li{display:flex;flex-direction:column;gap:24px;padding:96px clamp(16px,4.2vw,80px);border-left:1px solid var(--stroke);min-height:360px;box-sizing:border-box}
.stats li:first-child{border-left:0}
.stat-n{font-size:56px;font-weight:600;line-height:1;color:var(--accent);font-variant-numeric:oldstyle-nums}
.stat-l{font-size:24px;font-weight:500;line-height:36px;text-transform:uppercase;color:var(--text)}
@media (max-width:1100px){.stats{grid-template-columns:repeat(2,minmax(0,1fr))}.stats li:nth-child(3){border-left:0}.stats li{border-top:1px solid var(--stroke);min-height:0;padding:56px 24px}}
@media (max-width:560px){.stats{grid-template-columns:minmax(0,1fr)}.stats li{border-left:0}}

.pj{display:grid;grid-template-columns:minmax(220px,300px) minmax(0,1fr);gap:0 clamp(40px,6vw,100px);padding:40px clamp(16px,4.2vw,80px) 120px}
.pj-left{border-right:1px solid var(--stroke)}
.pj-titles{display:none}
.pj-right{display:flex;flex-direction:column;gap:100px;padding:60px 0 20px}
.pj-step{position:relative;display:grid;grid-template-columns:minmax(0,46fr) minmax(0,54fr);gap:40px 72px;align-items:center}
.pj-r{grid-template-columns:minmax(0,46fr) minmax(0,54fr)}
.pj-r .pj-media{order:2}
.pj-r .pj-text{order:1}
.pj-media{position:relative;aspect-ratio:2 / 3;overflow:hidden;background:#171717}
.pj-r .pj-media{aspect-ratio:1 / 1}
.pj-media img{width:100%;height:100%;object-fit:cover;display:block}
.pj-shade{position:absolute;inset:0;background:linear-gradient(80deg,rgba(0,0,0,.35),rgba(15,15,15,.25) 38%,rgba(102,102,102,.15));pointer-events:none}
.pj-ph{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:32px;text-align:center;font-size:15px;color:#8C8C8C;border:1px dashed #4D4D4D}
.pj-badge{position:absolute;top:56px;margin:0;background:#B45115;padding:18px 28px 24px;display:flex;flex-direction:column;align-items:center;gap:6px;z-index:2}
.pj-l .pj-badge{left:calc((100% - 72px) * .46 - 87px)}
.pj-r .pj-badge{left:calc((100% - 72px) * .46 - 16px)}
.pj-badge .corm{font-size:44px;font-weight:700;line-height:1;color:#FFFFFF;white-space:nowrap}
.pj-badge-t{font-size:14px;font-weight:500;color:#F3E3D3;white-space:nowrap}
.pj-text{display:flex;flex-direction:column;gap:16px;padding:40px 0;font-size:17px;line-height:28px;color:var(--muted)}
.pj-text p{margin:0}
.pj-inline{margin:0 0 4px;font-size:40px;font-weight:700;line-height:1.1;color:var(--text)}
.pj-list{margin:0;padding-left:22px;color:var(--accent-sm);display:flex;flex-direction:column;gap:6px}
@media (max-width:1000px){.pj{grid-template-columns:minmax(0,1fr)}.pj-left{display:none}.pj-step,.pj-r{grid-template-columns:minmax(0,1fr)}.pj-r .pj-media{order:0}.pj-l .pj-badge,.pj-r .pj-badge{left:16px;top:16px}.pj-text{padding:0}}
@supports (timeline-scope: --a) and (animation-timeline: view()){
  @media (prefers-reduced-motion: no-preference) and (min-width: 1001px){
    .pj{timeline-scope:--pj1,--pj2,--pj3,--pj4,--pj5,--pj6}
    .pj-s1{view-timeline-name:--pj1}.pj-s2{view-timeline-name:--pj2}.pj-s3{view-timeline-name:--pj3}.pj-s4{view-timeline-name:--pj4}.pj-s5{view-timeline-name:--pj5}.pj-s6{view-timeline-name:--pj6}
    .pj-titles{display:block;position:sticky;top:141px;height:300px}
    .pj-inline{display:none}
    .pj-t{position:absolute;inset:0 32px auto 0;margin:0;font-size:clamp(48px,4.4vw,72px);font-weight:700;line-height:1.15;color:var(--text);opacity:0;translate:0 24px;animation:pjT linear both;animation-range:cover 18% cover 82%}
    .pj-t1{animation-timeline:--pj1;animation-name:pjT1;animation-range:cover 0% cover 82%}
    .pj-t2{animation-timeline:--pj2}.pj-t3{animation-timeline:--pj3}.pj-t4{animation-timeline:--pj4}
    .pj-t5{animation-timeline:--pj5;animation-name:pjT6;animation-range:cover 18% cover 100%}
    .pj-t-long{font-size:clamp(40px,3.4vw,52px) !important}
    @keyframes pjT{0%{opacity:0;translate:0 24px}14%,86%{opacity:1;translate:0 0}100%{opacity:0;translate:0 -24px}}
    @keyframes pjT1{0%,86%{opacity:1;translate:0 0}100%{opacity:0;translate:0 -24px}}
    @keyframes pjT6{0%{opacity:0;translate:0 24px}14%,100%{opacity:1;translate:0 0}}
  }
}

.pj > *{animation:none !important}

.th-grid{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:1px solid var(--stroke);border-left:1px solid var(--stroke)}
@media (max-width:1100px){.th-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media (max-width:620px){.th-grid{grid-template-columns:minmax(0,1fr)}}
.th-card{display:flex;flex-direction:column;gap:10px;padding:28px 28px 32px;border-right:1px solid var(--stroke);border-bottom:1px solid var(--stroke);transition:background-color .2s ease}
.th-card:hover{background:var(--bg2)}
.th-top{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;color:var(--accent-sm)}
.th-n{font-family:"DM Mono",ui-monospace,monospace;font-size:15px}
.th-card svg{transition:transform .25s ease}
.th-card:hover svg{transform:translateY(-3px)}
.th-k{font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--label)}
.th-h{margin:0;font-size:28px;font-weight:500;line-height:1.15}
.th-p{margin:0;font-size:16px;line-height:25px;color:var(--body)}
.th-f{margin:auto 0 0;padding-top:14px;font-size:14px;font-weight:700;color:var(--accent-sm)}
`;

const svgProps = {
  width: 28, height: 28, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
  strokeWidth: 1.6, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true,
} as const;

const THEMES: { n: string; path: string; k: string; h: string; p: string; f: string }[] = [
  { n: "01", path: "M3 20h18M5 20v-8h14v8M2 12l10-7 10 7M10 20v-4h4v4M12 2v3", k: "Heritage", h: "Temples, maths and buildings", p: "Maths (priests’ houses), temples and other buildings of artistic and historical importance were restored, more than 250 historic structures in all.", f: "More than 250 structures" },
  { n: "02", path: "M12 3s6 7 6 11a6 6 0 0 1-12 0c0-4 6-11 6-11zM9 14a3 3 0 0 0 3 3", k: "Water and drains", h: "Drinking water and sewerage", p: "The town’s drinking water supply and sewer lines were rebuilt, and they went in first, before any street was paved over them.", f: "Infrastructure first" },
  { n: "03", path: "M3 6h18v12H3zM3 12h18M9 6v6M15 6v6M6 12v6M12 12v6M18 12v6", k: "Streets and paving", h: "Brick and stone, laid again", p: "Roads, lanes and courtyards were paved again in the traditional way, with brick or stone. Three new roads and three minibus parks followed the Master Plan.", f: "About 140,000 m² of paving" },
  { n: "04", path: "M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6", k: "Waste and the Municipality", h: "Keeping the city clean", p: "The project supported the Municipality in managing solid waste, with containers, container pits and a compost plant, and in building and running public toilets.", f: "Handed to the Municipality" },
  { n: "05", path: "M8 3h8M9 3c0 3-4 5-4 10a7 7 0 0 0 14 0c0-5-4-7-4-10M7 13h10", k: "Crafts and trades", h: "Potters, carvers and visitors", p: "Small trades, among them the potters, were supported, and the city began to receive visitors. Pottery Square is still a working square.", f: "Economic promotion" },
  { n: "06", path: "M2 8l10-5 10 5-10 5zM6 10v5c3 2.5 9 2.5 12 0v-5M22 8v6", k: "Schools and health", h: "Classrooms and clean water", p: "Six schools were rebuilt and 37 more were improved. A health education programme on hygiene, sanitation and drinking water produced a curriculum for Bhaktapur’s primary schools.", f: "6 schools rebuilt, 37 improved" },
  { n: "07", path: "M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3.3 2.7-5 6-5s6 1.7 6 5M16 5.5a3 3 0 0 1 0 5.6M21 20c0-2.5-1.3-4.2-4-4.8", k: "Community", h: "Neighbourhood committees", p: "Local development committees, self-help groups and school committees carried out most of the building work, sewers, paving and monuments, with a large share of the town taking part.", f: "About 1,200 people a day" },
  { n: "08", path: "M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14", k: "Planning the town", h: "A plan for the whole city", p: "Bhaktapur’s first urban development plan was drawn up. The work began in the north east quarter and grew until it covered roughly 40 per cent of the town.", f: "Roughly 40% of the town" },
];

export default function ProjectPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      {/* PAGE HEAD */}
      <section style={{ background: "var(--bg)", padding: "120px clamp(16px, 4.2vw, 80px) 96px" }}>
        <p style={{ margin: "0 0 20px", fontSize: 18, fontStyle: "italic", fontWeight: 500, color: "var(--text)" }}>1974 - 1986</p>
        <h1 className="serif" style={{ margin: 0, fontSize: "clamp(44px, 4.4vw, 64px)", fontWeight: 700, lineHeight: 1.25, maxWidth: "14ch" }}>The Bhaktapur Development Project</h1>
        <p style={{ margin: "20px 0 0", fontSize: 24, fontWeight: 500, lineHeight: "32px", color: "var(--body)", maxWidth: "44rem" }}>Twelve years, four components, and a city that kept going for forty more.</p>
      </section>

      {/* FACTS */}
      <section aria-label="The project in numbers" style={{ background: "var(--bg)", borderTop: "1px solid var(--stroke)", borderBottom: "1px solid var(--stroke)" }}>
        <ul className="stats">
          <li className="reveal"><span className="serif stat-n">250+</span><span className="stat-l">Historic structures restored</span></li>
          <li className="reveal-2"><span className="serif stat-n">12</span><span className="stat-l">Years, 1974 - 1986</span></li>
          <li className="reveal-3"><span className="serif stat-n">1,200</span><span className="stat-l">People from Bhaktapur on site each day</span></li>
          <li className="reveal-3"><span className="serif stat-n">40%</span><span className="stat-l">Of the town covered</span></li>
        </ul>
      </section>
      <div style={{ height: 200, background: "var(--bg)" }}></div>

      {/* THE STORY, STEP BY STEP */}
      <section className="pj" aria-label="The project, step by step" style={{ background: "var(--bg)" }}>
        <div className="pj-left">
          <div className="pj-titles">
            <p className="corm pj-t pj-t1" aria-hidden="true">A city in trouble</p>
            <p className="corm pj-t pj-t2" aria-hidden="true">One building</p>
            <p className="corm pj-t pj-t3" aria-hidden="true">Twelve years</p>
            <p className="corm pj-t pj-t4 pj-t-long" aria-hidden="true">How the project became the city’s own</p>
            <p className="corm pj-t pj-t5" aria-hidden="true">After 1986</p>
          </div>
        </div>
        <div className="pj-right">
          <article className="pj-step pj-s1 pj-l reveal" aria-labelledby="pj-h1">
            <div className="pj-media"><img src="/images/fe85db170c83ea36662d279459c9a57e.jpg" alt="A Bhaktapur house after the 1934 earthquake, its walls cracked, propped up with timber beams, rubble in the street" /><div className="pj-shade" aria-hidden="true"></div></div>
            <p className="pj-badge"><span className="corm">1934</span><span className="pj-badge-t">The earthquake</span></p>
            <div className="pj-text">
              <h3 id="pj-h1" className="corm pj-inline">A city in trouble</h3>
              <p>Bhaktapur in the early 1970s was not the city visitors photograph today. The 1934 earthquake had brought down much of it. The Tibet trade that had made the city rich fell away after the border closed in the late 1950s. Families with means moved to Kathmandu. Of the roughly 40,000 people who remained, about two thirds worked the land, and for part of each year there was not enough work to go round.</p>
            </div>
          </article>
          <article className="pj-step pj-s2 pj-r reveal" aria-labelledby="pj-h2">
            <div className="pj-media"><img src="/images/6861ceb23badb956aefabb9a2019fa14.jpg" alt="Bhaktapur Durbar Square at dusk, pigeons rising over the brick-paved square and its temples" /><div className="pj-shade" aria-hidden="true"></div></div>
            <p className="pj-badge"><span className="corm">1970</span><span className="pj-badge-t">A wedding gift</span></p>
            <div className="pj-text">
              <h3 id="pj-h2" className="corm pj-inline">One building</h3>
              <p>In 1970, Nepal’s Crown Prince Birendra married. Germany needed a wedding gift, and a diplomat at the German Embassy in Kathmandu suggested restoring a historic building instead of sending something to put on a shelf. The Pujari Math at Dattatreya Square was chosen, a 15th century priests’ house, rebuilt in 1763 and by then close to collapse. German architects worked on it through 1971 and 1972. It still stands, and it holds the Woodcarving Museum and the Peacock Window.</p>
            </div>
          </article>
          <article className="pj-step pj-s3 pj-l reveal" aria-labelledby="pj-h3">
            <div className="pj-media"><img src="/images/6e3633d0c5523ffc8cc7f6db300dcf44.jpg" alt="A three-storey Bhaktapur building wrapped in bamboo scaffolding during restoration in the 1970s" /><div className="pj-shade" aria-hidden="true"></div></div>
            <p className="pj-badge"><span className="corm">1974</span><span className="pj-badge-t">12 years</span></p>
            <div className="pj-text">
              <h3 id="pj-h3" className="corm pj-inline">Twelve years</h3>
              <p>The Pujari Math led to something much larger. In 1974 the Government of Nepal and the Federal Republic of Germany began the Bhaktapur Development Project. It ran for twelve years, in four phases, implemented by the Bhaktapur Development Board on the Nepali side with German technical cooperation on the other.</p>
              <p>It did four things at once, which in 1974 was unusual anywhere:</p>
              <ol className="pj-list">
                <li>Restored maths, temples and other buildings of artistic and historical importance</li>
                <li>Rebuilt drinking water, sewerage, street paving and waste disposal</li>
                <li>Supported small trades, including the potters, and opened the city to visitors</li>
                <li>Prepared an urban development plan for the town</li>
              </ol>
              <p>Schools were improved alongside it. The work began in the north east quarter and spread until it covered roughly 40 per cent of the town. More than 250 historic structures, large and small, were restored. At its height about 1,200 people from Bhaktapur worked on the sites each day.</p>
            </div>
          </article>
          <article className="pj-step pj-s4 pj-r reveal" aria-labelledby="pj-h4">
            <div className="pj-media"><img src="/images/a930eda73959962412e35353f1eff2be.jpg" alt="A Bhaktapur woodcarver at work on a carved timber panel" /><div className="pj-shade" aria-hidden="true"></div></div>
            <p className="pj-badge"><span className="corm">1974–86</span><span className="pj-badge-t">Four phases</span></p>
            <div className="pj-text">
              <h3 id="pj-h4" className="corm pj-inline">How the project became the city’s own</h3>
              <p>The project did not stay the same across its twelve years, and the way it changed is the reason it is still visible today. It began with around a dozen long term German experts leading the technical work.</p>
              <p>By the later phases the experts had become advisers, local committees and Bhaktapur institutions had joined the planning, and decisions sat with the people who would live with the results. Those phases took longer. They are also the reason the work continued long after the funding stopped.</p>
            </div>
          </article>
          <article className="pj-step pj-s5 pj-l reveal" aria-labelledby="pj-h5">
            <div className="pj-media"><img src="/images/75e9696f8545392e76382ba170a62b2b.jpg" alt="Bhaktapur after 1986" /><div className="pj-shade" aria-hidden="true"></div></div>
            <p className="pj-badge"><span className="corm">1986</span><span className="pj-badge-t">And after</span></p>
            <div className="pj-text">
              <h3 id="pj-h5" className="corm pj-inline">After 1986</h3>
              <p>The project closed in 1986. Germany came back twice as a guest rather than as a project. In 1987 Chancellor Helmut Kohl visited Nepal, opened the Woodcarving Museum in the restored Pujari Math, and pledged one more building. That building was the Chyasilin Mandap, the eight cornered pavilion on Durbar Square that the 1934 earthquake had destroyed completely. Gotz Hagmuller and Niels Gutschow rebuilt it between 1987 and 1990, working from old photographs and eight original pillars that survivors of 1934 helped them find, with craftsmen from Bhaktapur and Patan and a hidden steel and concrete frame inside.</p>
              <p>On 25 April 2015 the earthquake came again. Bhaktapur lost more than 300 people. More than 30,000 houses were damaged and 116 monuments were hit, 67 of them destroyed. The Chyasilin Mandap was undamaged.</p>
              <p>Bhaktapur rebuilt, as it had been doing since 1986, led by the Municipality, its artisans and its residents. The skills were already here, and so was the will.</p>
            </div>
          </article>
        </div>
      </section>

      {/* THEMES OF THE PROJECT */}
      <section aria-labelledby="th-h" style={{ background: "var(--bg)", padding: "100px clamp(16px, 4.2vw, 80px) 0" }}>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "24px 64px", marginBottom: 48 }}>
          <div>
            <p style={{ margin: "0 0 12px", fontSize: 14, fontWeight: 700, letterSpacing: ".16em", textTransform: "uppercase", color: "var(--accent-sm)" }}>Themes of the project</p>
            <h2 id="th-h" className="serif" style={{ margin: 0, fontSize: 40, fontWeight: 700, lineHeight: 1.2, color: "var(--accent)" }}>Temples and sewers, one project</h2>
          </div>
          <p style={{ margin: 0, maxWidth: "34rem", fontSize: 18, lineHeight: "28px", color: "var(--body)" }}>The project treated heritage and the everyday city as one job. In 1974 that was unusual anywhere. These are the eight things it worked on.</p>
        </div>
        <ul className="th-grid">
          {THEMES.map((t) => (
            <li key={t.n} className="th-card reveal">
              <span className="th-top"><span className="th-n">{t.n}</span><svg {...svgProps}><path d={t.path}></path></svg></span>
              <span className="th-k">{t.k}</span>
              <h3 className="corm th-h">{t.h}</h3>
              <p className="th-p">{t.p}</p>
              <p className="th-f">{t.f}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
