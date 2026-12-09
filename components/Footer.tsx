import Link from "next/link";

const linkHead = { margin: 0, fontSize: 16, fontWeight: 700, lineHeight: "28px", color: "var(--label)" } as const;

export default function Footer() {
  return (
    <footer style={{ background: "var(--bg)", padding: "100px clamp(16px, 4vw, 80px) 0", display: "flex", flexDirection: "column", gap: 10, overflow: "hidden" }}>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: 40 }}>
        <ul aria-label="Partners" style={{ listStyle: "none", margin: 0, padding: "16px 0", width: 183, background: "#FFFFFF", display: "flex", flexDirection: "column", alignItems: "center", gap: 32 }}>
          <li style={{ width: 130 }}><img src="/images/1e98a0233822bbe7aa2359fe7c5b18ed.png" alt="Emblem of Nepal" style={{ width: "100%", height: "auto", display: "block" }} /></li>
          <li style={{ width: 175 }}><img src="/images/196e227ea9710dbe99be64c4cc30628c.png" alt="German Cooperation, implemented by GIZ" style={{ width: "100%", height: "auto", display: "block" }} /></li>
          <li style={{ width: 130 }}><img src="/images/7edbd2bc361c1e2ed9b09095361f0ef4.png" alt="Federal Ministry for Economic Cooperation and Development (BMZ)" style={{ width: "100%", height: "auto", display: "block" }} /></li>
        </ul>
        <nav aria-label="Quick links" className="foot-col">
          <h2 style={linkHead}>Quick Links</h2>
          <Link href="/">Home</Link>
          <Link href="/project">Project</Link>
          <Link href="/exhibition">Exhibition</Link>
          <Link href="/then-and-now">Then &amp; Now</Link>
          <Link href="/voices">Voices</Link>
        </nav>
        <nav aria-label="Explore" className="foot-col">
          <h2 style={linkHead}>Explore</h2>
          <Link href="/timeline">Timeline</Link>
          <Link href="/resources">Resources</Link>
          <Link href="/partners">Partners</Link>
          <Link href="/photo-archive">Photo archive</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/visit">Visit</Link>
        </nav>
        <nav aria-label="Others" className="foot-col">
          <h2 style={linkHead}>Others</h2>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms &amp; Conditions</a>
          <a href="#cookies">Cookies Policies</a>
        </nav>
      </div>
      <img src="/images/4fd392dc9de33e1ed87fe1121cdbdf93.png" alt="" aria-hidden="true" style={{ display: "block", width: "100%", maxWidth: 1760, height: "auto", margin: "40px auto 0", filter: "var(--line-filter)", opacity: 0.3 }} />
    </footer>
  );
}
