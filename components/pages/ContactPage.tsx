"use client";

import { useState } from "react";

const css = String.raw`
.ct-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:28px 24px}
@media (max-width:760px){.ct-grid{grid-template-columns:minmax(0,1fr)}}
.ct-field{display:flex;flex-direction:column;gap:14px;min-width:0}
.ct-field.full{grid-column:1 / -1}
.ct-label{font-size:18px;font-weight:500;letter-spacing:.02em;color:var(--text)}
.ct-in{font:inherit;font-size:17px;letter-spacing:.02em;width:100%;box-sizing:border-box;height:64px;padding:0 20px;border:1px solid var(--stroke);border-radius:0;background:transparent;color:var(--text);transition:border-color .18s ease}
.ct-in::placeholder{color:var(--muted)}
.ct-in:focus{outline:none;border-color:var(--accent-sm)}
textarea.ct-in{height:200px;padding:18px 20px;line-height:26px;resize:vertical}
.ct-err{margin:0;font-size:14px;color:var(--accent-sm)}
.ct-send{display:inline-flex;align-items:center;gap:22px;height:64px;padding:0 32px;border:0;background:#B45115;color:#FFFFFF;font:inherit;font-size:19px;font-weight:500;letter-spacing:.03em;cursor:pointer;transition:color .18s ease}
.ct-send:hover{color:#171717}
`;

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [org, setOrg] = useState("");
  const [msg, setMsg] = useState("");
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState(false);

  const nameBad = !name.trim();
  const emailBad = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const showNameErr = tried && nameBad;
  const showEmailErr = tried && emailBad;
  const firstName = name.trim().split(/\s+/)[0] || "";

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (nameBad || emailBad) {
      setTried(true);
      try {
        const id = nameBad ? "ct-name" : "ct-email";
        const el = e.currentTarget.querySelector<HTMLElement>("#" + id);
        if (el) el.focus();
      } catch {}
      return;
    }
    setSent(true);
    setTried(false);
  };

  const reset = () => {
    setSent(false);
    setName("");
    setEmail("");
    setOrg("");
    setMsg("");
    setTried(false);
  };

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />

      <section style={{ background: "var(--bg)", padding: "100px clamp(16px, 4.2vw, 80px) 40px" }}>
        <p style={{ margin: "0 0 16px", fontSize: 18, fontStyle: "italic", fontWeight: 500, textTransform: "uppercase", color: "var(--muted)" }}>Enquiries · Research · Shared memories</p>
        <h1 className="serif" style={{ margin: 0, fontSize: "clamp(48px, 4.4vw, 64px)", fontWeight: 700, lineHeight: 1.1 }}>Contact</h1>
        <p style={{ margin: "20px 0 0", maxWidth: "48rem", fontSize: 22, fontWeight: 500, lineHeight: "32px", color: "var(--muted)" }}>Get in touch about the exhibition, explore the archive, or share your own connection to Bhaktapur.</p>
      </section>

      <section aria-labelledby="ct-h" style={{ background: "var(--bg)", padding: "60px clamp(16px, 4.2vw, 80px) 120px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: 12, marginBottom: 36 }}>
          <h2 id="ct-h" className="serif" style={{ margin: 0, fontSize: 36, fontWeight: 600 }}>Send a message</h2>
          {!sent && <span style={{ fontSize: 15, color: "var(--muted)" }}>* Required fields</span>}
        </div>
        {!sent && (
          <form onSubmit={submit} noValidate>
            <div className="ct-grid">
              <div className="ct-field">
                <label className="ct-label" htmlFor="ct-name">Your name *</label>
                <input id="ct-name" className="ct-in" type="text" autoComplete="name" placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} aria-required="true" aria-invalid={showNameErr} aria-describedby="ct-name-err" />
                {showNameErr && <p id="ct-name-err" className="ct-err">Please enter your name.</p>}
              </div>
              <div className="ct-field">
                <label className="ct-label" htmlFor="ct-email">Email address *</label>
                <input id="ct-email" className="ct-in" type="email" autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} aria-required="true" aria-invalid={showEmailErr} aria-describedby="ct-email-err" />
                {showEmailErr && <p id="ct-email-err" className="ct-err">Please enter an email address like name@example.com.</p>}
              </div>
              <div className="ct-field full">
                <label className="ct-label" htmlFor="ct-org">Organisation (optional)</label>
                <input id="ct-org" className="ct-in" type="text" autoComplete="organization" placeholder="Organisation or institution" value={org} onChange={(e) => setOrg(e.target.value)} />
              </div>
              <div className="ct-field full">
                <label className="ct-label" htmlFor="ct-msg">Your message</label>
                <textarea id="ct-msg" className="ct-in" rows={6} placeholder="Tell us a little more about your enquiry…" value={msg} onChange={(e) => setMsg(e.target.value)} />
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 20, marginTop: 32 }}>
              <p style={{ margin: 0, fontSize: 16, color: "var(--body)" }}>Please don’t include sensitive personal information.</p>
              <button type="submit" className="ct-send">
                Send message{" "}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
              </button>
            </div>
          </form>
        )}
        {sent && (
          <div role="status" style={{ border: "1px solid var(--stroke)", padding: "48px 40px", maxWidth: 760 }}>
            <p className="serif" style={{ margin: 0, fontSize: 30, fontWeight: 600 }}>Thank you, {firstName}</p>
            <p style={{ margin: "12px 0 28px", fontSize: 18, fontWeight: 500, lineHeight: "28px", color: "var(--muted)" }}>Your message has been sent. We’ll reply to {email}.</p>
            <button type="button" className="btn" onClick={reset} style={{ background: "var(--btn-bg)", color: "var(--btn-fg)" }}>Send another message</button>
          </div>
        )}
      </section>
    </>
  );
}
