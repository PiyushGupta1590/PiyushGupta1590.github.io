import { useEffect, useState } from "react";

const GH = "https://github.com/PiyushGupta1590";
const MAIL = "krguptapiyush98@gmail.com";

const THEMES = {
  tetsuo: {
    label: "TETSUO",
    bg: "#111111",
    bgDeep: "#0B0B0B",
    surface: "#171717",
    ink: "#F4F3EF",
    inkInvert: "#0B0B0B",
    muted: "#9A9A9A",
    accent: "#FF6B00",
    border: "1px solid rgba(255,255,255,.14)",
    jp: "",
    shades: { 0: "#1F1F1F", 1: "#592500", 2: "#A34100", 3: "#E55D00", 4: "#FF9440" },
  },
  jjk: {
    label: "JJK",
    bg: "#E7DBC0",
    bgDeep: "#DCD0B2",
    surface: "#EFE5CE",
    ink: "#1B1815",
    inkInvert: "#F6EED9",
    muted: "#4F4539",
    accent: "#B32922",
    border: "2px solid #B32922",
    jp: "呪術",
    shades: { 0: "#D8CCB0", 1: "#DC9A8D", 2: "#CB5D4E", 3: "#A8241D", 4: "#1F8E9B" },
  },
  csm: {
    label: "CSM",
    bg: "#131313",
    bgDeep: "#0B0B0B",
    surface: "#181818",
    ink: "#EFE8D5",
    inkInvert: "#0E0E0D",
    muted: "#B0A999",
    accent: "#E09124",
    border: "2px solid #EFE8D5",
    jp: "公安",
    shades: { 0: "#1E1E1E", 1: "#4F3410", 2: "#8F5B15", 3: "#CC831F", 4: "#F5B951" },
  },
};

const PROJECTS = [
  ["data", "Retail Inventory & Supply Chain", "34,565 sales transactions analysed; surfaced an estimated $42,850 stockout revenue opportunity.", "SQL, Python, Power BI, DAX", [["Code", `${GH}/retail-inventory-supply-chain-analysis/tree/main/retail-inventory-supply-chain-analysis-main`]]],
  ["data", "Retail Channel Performance", "Python ETL into a PostgreSQL star schema with data quality checks and Power BI reporting.", "Python, PostgreSQL, Power BI", [["Code", `${GH}/Retail-channel-performance-dashboard/tree/main/retail-channel-performance-dashboard-main`]]],
  ["data", "Marketing Campaign Analytics", "Compared ROI, ROAS, CPA, CTR and conversion across campaigns and platforms.", "Python, MySQL, Power BI", [["Code", `${GH}/Marketing-campaign-performance-analytics/tree/main/marketing-campaign-performance-analytics-main`]]],
  ["data", "E-commerce Order Fulfilment", "50,000 synthetic orders: COD cancellations at 7.6% against 4.9% for UPI.", "SQL, Dashboard", [["Code", `${GH}/E-commerce-Order-Fulfilment-Analysis-`]]],
  ["data", "E-commerce User Event Funnel", "Five-stage funnel over 4,291 visitors; Email converted best at 34%.", "BigQuery, SQL", [["Code", `${GH}/Ecommerce_User_Event_Analysis`], ["Slides", "https://docs.google.com/presentation/d/1NFVcMvxRh6EaY6Y020gBVbu6On43nrYy/edit?usp=sharing"]]],
  ["data", "A/B Test on Ad Campaigns", "Two-proportion z-tests on 29 days of control and test campaign data.", "MySQL, Python, Statistics", [["Code", `${GH}/A-B-Testing-Campaign-Analysis`]]],
  ["data", "Customer Retention & Cohorts", "4,100+ customers: six-month lifetime value of $158 full-price against $49 discount.", "Python, Excel", [["Code", `${GH}/Cohort-Retention-Analyis/tree/main/cohort-retention-analysis`]]],
  ["data", "Netflix Content Dashboard", "Explore titles by geography, genre, rating and release year.", "Tableau", [["Dashboard", "https://public.tableau.com/app/profile/piyush.gupta2451/viz/Netflix_Dashboard_17953323260200/NETFLIX"]]],
  ["ai", "GroundedRAG", "Self-validating RAG that rewrites the query and retrieves again when context fails its check.", "LangGraph, Chroma, Ragas", [["Code", `${GH}/Grounded_Rag`], ["Live demo", "https://groundedrag-j9gsqevdyckjwv9cwg3niu.streamlit.app/"]]],
  ["ai", "SME Financial Health Monitor", "Three agents turn raw spreadsheets into cash-flow, risk and summary reports.", "CrewAI, Gradio", [["Live demo", "https://bitan09-neon.hf.space/"]]],
  ["ai", "LitQuest Book Recommender", "Semantic search over 7K books with category and tone filters.", "LangChain, Chroma, Gradio", [["Code", `${GH}/Book_reccomendation_system`]]],
  ["ai", "LinkSentry", "Malicious URL detection on imbalanced data using SMOTE and ensembles.", "Scikit-learn", [["Code", `${GH}/Phising_url_detection`]]],
  ["ai", "MoodLens", "CNN that classifies emotions from facial expressions.", "TensorFlow, OpenCV", [["Code", `${GH}/Emotion_recognition`]]],
];

const SKILLS = [
  ["Data Engineering & Query", ["SQL", "MySQL", "PostgreSQL", "BigQuery", "Python", "Pandas", "NumPy", "Excel"]],
  ["Reporting & BI", ["Power BI", "DAX", "Power Query", "Tableau", "KPI Dashboards"]],
  ["Product & Business Analytics", ["Funnel Analysis", "Cohort Analysis", "Retention", "A/B Testing", "Hypothesis Testing"]],
  ["AI & Machine Learning", ["PyTorch", "Scikit-learn", "LangChain", "LangGraph", "CrewAI", "Ragas"]],
];

const HEAT = [
  { label: "PEAK MONTH I", weeks: ["----010", "0111110", "1223332", "3444422", "2003302"] },
  { label: "PEAK MONTH II", weeks: ["-000032", "2000043", "2101000", "0000000", "000----"] },
  { label: "PEAK MONTH III", weeks: ["----040", "3000000", "2044343", "2000000", "0010000"] },
];

const SCRATCH = [
  ["Linear Regression", [["Simple, OLS", "1lqUSdZ2OTYQSXMML6ejOYsNjczYMjinD"], ["Multiple, OLS", "1nuVNrkiQ0ur7ouG0l30zl5oGT4Jz9Jfz"], ["Simple, gradient descent", "1h2IrEujrhVJ_JlhuJUPb0rHKORz7grsm"], ["Multiple, gradient descent", "1jP_GSIaoOUzZuTsCmsCld3vs2YcMEuxL"]]],
  ["Ridge & Logistic", [["Ridge, OLS", "1OZWi6b2HKjFIms4CJegwIfHBOtfw99x5"], ["Ridge, gradient descent", "1L7VWYDgfObGZ5GLiAIbzLGEXMZr8KpHG"], ["Logistic regression", "1dxeVeEkUn8rspnjrDMgBbdusojKVDTfq"]]],
  ["Clustering", [["K-means", "1i3hkC77zvlLzjiNeW-SaEUPJ66REKeI_"], ["Hierarchical", "1DKB6KBPF5FNGwuZaO9iC8r6wxVBV-azb"]]],
  ["PCA & Perceptron", [["PCA", "1dhEekEA6O5MiDVcQQkdheIbNkOIaVxia"], ["Perceptron", "1Ssed2NyDG9niylDgZIzgWecD1lc_21F8"]]],
];

const CERTS = [
  ["Perform Cohort Analysis", "Coursera, Dec 2026"],
  ["SQL Intermediate", "HackerRank, Nov 2026 · ID E2AE47A62355"],
  ["SQL Basic", "HackerRank, Oct 2026 · ID F5C3A88394FC"],
  ["Computational Thinking & Data Science", "MIT OpenCourseWare, May 2026"],
  ["Pandas", "Kaggle, Mar 2026"],
  ["Intro to Machine Learning", "Kaggle, Mar 2026"],
  ["100 Days of Machine Learning", "CampusX"],
  ["Machine Learning using Python", "SuperDataScience, Feb 2025"],
];

const ME = {
  "Anime and manga": [],
  "Favourite characters": [],
  Movies: [],
  Books: [],
  Songs: [],
  Philosophy: [],
  Travel: [],
  "Interview experience": [],
  "Case studies": [],
  "Tech stack": [
    ["Data", "SQL, Python, Pandas, NumPy, Excel"],
    ["Reporting", "Power BI, DAX, Tableau"],
    ["AI and ML", "Scikit-learn, LangChain, LangGraph, Ragas"],
  ],
};

const PAGES = [
  ["home", "Home"],
  ["work", "Work"],
  ["practice", "Practice"],
  ["about", "About"],
  ["offduty", "Off Duty"],
  ["contact", "Contact"],
];

const pageFromHash = () => {
  const h = window.location.hash.slice(1).toLowerCase();
  return PAGES.some(([id]) => id === h) ? h : "home";
};

const Ext = ({ href, children, className, style }) => (
  <a href={href} target="_blank" rel="noreferrer" className={className} style={style}>{children}</a>
);

export default function PiyushGuptaPortfolio() {
  const [themeKey, setThemeKey] = useState(() => {
    const saved = typeof window !== "undefined" ? localStorage.getItem("pg_theme") : null;
    return saved && THEMES[saved] ? saved : "tetsuo";
  });
  const [page, setPage] = useState(pageFromHash);
  const [filter, setFilter] = useState("all");
  const [offTab, setOffTab] = useState(Object.keys(ME)[0]);

  const t = THEMES[themeKey];

  useEffect(() => {
    try { localStorage.setItem("pg_theme", themeKey); } catch {}
  }, [themeKey]);

  useEffect(() => {
    const go = () => { setPage(pageFromHash()); window.scrollTo(0, 0); };
    window.addEventListener("hashchange", go);
    return () => window.removeEventListener("hashchange", go);
  }, []);

  const visibleProjects = filter === "all" ? PROJECTS : PROJECTS.filter((p) => p[0] === filter);

  const btnOutline = {
    display: "inline-flex", alignItems: "center", gap: 8, padding: "11px 22px",
    border: `1.5px solid ${t.ink}`, color: t.ink, fontSize: 11, fontWeight: 700,
    letterSpacing: ".18em", textTransform: "uppercase", cursor: "pointer", background: "transparent",
  };
  const btnAccent = {
    ...btnOutline, borderColor: t.accent, background: t.accent, color: t.inkInvert,
  };

  return (
    <div style={{ minHeight: "100vh", background: t.bg, color: t.ink, fontFamily: "Inter, sans-serif", transition: "all .25s ease" }}>
      <header style={{ position: "sticky", top: 0, zIndex: 40, background: t.bgDeep, borderBottom: `2px solid ${themeKey === "jjk" ? t.accent : t.ink}`, padding: "0 28px" }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", height: 74, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, flexWrap: "wrap" }}>
          <a href="#home" style={{ fontFamily: "Anton, Impact, sans-serif", fontSize: 25, letterSpacing: ".06em", color: themeKey === "jjk" ? t.accent : t.ink, textDecoration: "none" }}>
            PIYUSH<span style={{ color: t.accent }}>.</span> {t.jp && <span style={{ fontSize: 12, fontFamily: "'Noto Sans JP', sans-serif" }}>{t.jp}</span>}
          </a>
          <nav style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
            {PAGES.map(([id, label]) => (
              <a key={id} href={`#${id}`} style={{ fontSize: 11, fontWeight: 700, letterSpacing: ".18em", textTransform: "uppercase", textDecoration: "none", color: page === id ? t.accent : t.muted }}>
                {label}
              </a>
            ))}
          </nav>
          <div style={{ display: "inline-flex", border: `1px solid ${t.ink}`, padding: 2, gap: 2 }}>
            {Object.entries(THEMES).map(([key, meta]) => (
              <button
                key={key}
                type="button"
                onClick={() => setThemeKey(key)}
                style={{
                  padding: "5px 10px", fontSize: 10, fontWeight: 700, letterSpacing: ".14em", border: 0, cursor: "pointer",
                  background: themeKey === key ? t.accent : "transparent",
                  color: themeKey === key ? t.inkInvert : t.muted,
                }}
              >
                {meta.label}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div style={{ maxWidth: 1180, margin: "0 auto", padding: "0 28px" }}>
        {page === "home" && (
          <main style={{ padding: "68px 0 88px" }}>
            <p style={{ fontFamily: "'Space Mono', monospace", fontSize: 10, letterSpacing: ".22em", color: t.accent, fontWeight: 700 }}>
              — DATA ANALYST · {t.label} EDITION
            </p>
            <h1 style={{ fontFamily: "'Barlow Condensed', Impact, sans-serif", fontSize: "clamp(42px,6vw,74px)", fontWeight: 800, lineHeight: 0.96, textTransform: "uppercase", margin: "12px 0 0" }}>
              TURNING DATA INTO <span style={{ color: t.accent }}>BETTER BUSINESS</span> DECISIONS.
            </h1>
            <div style={{ width: 28, height: 3, background: t.accent, margin: "22px 0" }} />
            <p style={{ maxWidth: 560, color: t.muted, fontSize: 15, lineHeight: 1.85 }}>
              Hey, I’m Piyush Gupta! I enjoy exploring how things work, asking sharper questions, and uncovering compelling stories hidden inside messy datasets.
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginTop: 30 }}>
              <a href="#work" style={{ ...btnOutline, textDecoration: "none" }}>VIEW PROJECTS</a>
              <a href={`mailto:${MAIL}`} style={{ ...btnAccent, textDecoration: "none" }}>GET IN TOUCH</a>
            </div>
          </main>
        )}

        {page === "work" && (
          <section style={{ padding: "56px 0 84px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 18, marginBottom: 32 }}>
              <h1 style={{ fontFamily: "'Barlow Condensed', Impact, sans-serif", fontSize: 52, margin: 0, textTransform: "uppercase" }}>
                SELECTED <span style={{ color: t.accent }}>WORK</span>
              </h1>
              <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                {[["all", "ALL (13)"], ["data", "DATA ANALYTICS (8)"], ["ai", "AI & ML (5)"]].map(([id, label]) => (
                  <button key={id} type="button" onClick={() => setFilter(id)} style={filter === id ? btnAccent : btnOutline}>{label}</button>
                ))}
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 20 }}>
              {visibleProjects.map(([cat, name, text, stack, links], idx) => (
                <article key={name} style={{ background: t.surface, border: t.border, padding: 24, display: "flex", flexDirection: "column" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, fontFamily: "'Space Mono', monospace", marginBottom: 12 }}>
                    <span style={{ color: t.accent, fontWeight: 700 }}>CASE {String(idx + 1).padStart(2, "0")}</span>
                    <span style={{ color: t.muted }}>{cat === "data" ? "DATA" : "AI / ML"}</span>
                  </div>
                  <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 25, textTransform: "uppercase", margin: "0 0 8px" }}>{name}</h3>
                  <p style={{ fontSize: 10.5, fontFamily: "'Space Mono', monospace", color: t.accent, margin: "0 0 12px" }}>{stack}</p>
                  <p style={{ color: t.muted, fontSize: 13.5, flex: 1, margin: "0 0 18px" }}>{text}</p>
                  <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                    {links.map(([l, u]) => <Ext key={l} href={u} style={{ ...btnOutline, padding: "6px 12px", fontSize: 10, textDecoration: "none" }}>{l} ↗</Ext>)}
                  </div>
                </article>
              ))}
            </div>
            <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 38, textTransform: "uppercase", margin: "52px 0 22px" }}>ML Algorithms From Scratch</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 18 }}>
              {SCRATCH.map(([topic, books], idx) => (
                <article key={topic} style={{ background: t.surface, border: t.border, padding: 22 }}>
                  <div style={{ fontSize: 10, fontFamily: "'Space Mono', monospace", color: t.accent, marginBottom: 8 }}>LAB {String(idx + 1).padStart(2, "0")}</div>
                  <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 22, textTransform: "uppercase", margin: "0 0 12px" }}>{topic}</h3>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
                    {books.map(([label, id]) => (
                      <li key={id} style={{ marginBottom: 8 }}><Ext href={`https://colab.research.google.com/drive/${id}`} style={{ color: t.muted, fontSize: 13, textDecoration: "none" }}>{label} ↗</Ext></li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </section>
        )}

        {page === "practice" && (
          <section style={{ padding: "56px 0 84px" }}>
            <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 52, textTransform: "uppercase", margin: "0 0 24px" }}>LEETCODE <span style={{ color: t.accent }}>LOG</span></h1>
            <div style={{ background: t.surface, border: t.border, borderLeft: `5px solid ${t.accent}`, padding: 28, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 20, alignItems: "center" }}>
              <div>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 54, fontWeight: 800, color: t.accent, lineHeight: 1 }}>115</div>
                <div style={{ fontSize: 11, fontFamily: "'Space Mono', monospace", color: t.muted }}>Problems solved in C++ · 331 submissions · 30-day streak</div>
              </div>
              <span style={{ background: t.accent, color: t.inkInvert, padding: "9px 14px", fontSize: 11, fontFamily: "'Space Mono', monospace", fontWeight: 700 }}>50 DAYS BADGE 2026</span>
            </div>
            <div style={{ background: t.surface, border: t.border, padding: 28, marginTop: 20, display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 36 }}>
              {HEAT.map((m) => (
                <div key={m.label} style={{ textAlign: "center" }}>
                  <div style={{ display: "flex", gap: 5 }}>
                    {m.weeks.map((w, i) => (
                      <div key={i} style={{ display: "flex", flexDirection: "column", gap: 5 }}>
                        {[...w].map((c, d) => <span key={d} style={{ width: 20, height: 20, display: "block", background: t.shades[c] || "transparent" }} />)}
                      </div>
                    ))}
                  </div>
                  <div style={{ fontSize: 9, fontFamily: "'Space Mono', monospace", color: t.muted, marginTop: 8 }}>{m.label}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {page === "about" && (
          <section style={{ padding: "56px 0 84px" }}>
            <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 52, textTransform: "uppercase", margin: "0 0 28px" }}>ABOUT <span style={{ color: t.accent }}>PIYUSH</span></h1>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 36 }}>
              <div>
                <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 30, textTransform: "uppercase" }}>Experience & Education</h2>
                <p style={{ fontSize: 10, fontFamily: "'Space Mono', monospace", color: t.accent }}>AUG 2026 — DEC 2026 · AHMEDABAD</p>
                <h3 style={{ margin: "2px 0" }}>Growth Partner Intern, Reelo</h3>
                <p style={{ color: t.muted, fontSize: 14 }}>Analysed customer segments and activity to support DAU, re-engagement and repeat-purchase campaigns.</p>
                <p style={{ fontSize: 10, fontFamily: "'Space Mono', monospace", color: t.accent, marginTop: 18 }}>JUN 2026 — JUL 2026 · NOIDA</p>
                <h3 style={{ margin: "2px 0" }}>Summer Intern, BHEL</h3>
                <p style={{ fontSize: 10, fontFamily: "'Space Mono', monospace", color: t.accent, marginTop: 18 }}>EXPECTED JULY 2027 · JAIPUR</p>
                <h3 style={{ margin: "2px 0" }}>B.Tech, Electronics & Communication — LNMIIT</h3>
                <p style={{ color: t.muted, fontSize: 14 }}>Thesis in progress: explainable and conversational AI for information retrieval.</p>
              </div>
              <div>
                <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 30, textTransform: "uppercase" }}>Skills</h2>
                {SKILLS.map(([group, items]) => (
                  <div key={group} style={{ marginBottom: 18 }}>
                    <div style={{ fontSize: 11, fontFamily: "'Space Mono', monospace", color: t.accent, marginBottom: 8 }}>{group}</div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                      {items.map((item) => <span key={item} style={{ fontSize: 10.5, fontFamily: "'Space Mono', monospace", border: `1px solid ${t.ink}`, padding: "5px 10px" }}>{item}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 30, textTransform: "uppercase", margin: "44px 0 18px" }}>Certifications</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))", gap: 18 }}>
              {CERTS.map(([name, by], idx) => (
                <article key={name} style={{ background: t.surface, border: t.border, padding: 20 }}>
                  <div style={{ fontSize: 10, fontFamily: "'Space Mono', monospace", color: t.accent }}>CERT {String(idx + 1).padStart(2, "0")}</div>
                  <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 20, margin: "6px 0" }}>{name}</h3>
                  <p style={{ color: t.muted, fontSize: 12.5, margin: 0 }}>{by}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {page === "offduty" && (
          <section style={{ padding: "56px 0 84px" }}>
            <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 52, textTransform: "uppercase", margin: "0 0 22px" }}>OFF <span style={{ color: t.accent }}>DUTY</span></h1>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 24 }}>
              {Object.keys(ME).map((k) => <button key={k} type="button" onClick={() => setOffTab(k)} style={k === offTab ? btnAccent : btnOutline}>{k}</button>)}
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 18 }}>
              {(ME[offTab].length ? ME[offTab] : [["Coming soon", "Archive entry in progress — still writing this one."]]).map(([title, why], idx) => (
                <article key={title} style={{ background: t.surface, border: t.border, padding: 22 }}>
                  <div style={{ fontSize: 10, fontFamily: "'Space Mono', monospace", color: t.accent }}>LOG {String(idx + 1).padStart(2, "0")}</div>
                  <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: 22, margin: "6px 0" }}>{title}</h3>
                  <p style={{ color: t.muted, fontSize: 13.5, margin: 0 }}>{why}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {page === "contact" && (
          <section style={{ padding: "72px 0 96px" }}>
            <h1 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(40px,5vw,64px)", textTransform: "uppercase", margin: "0 0 18px" }}>HIRING FOR <span style={{ color: t.accent }}>DATA OR AI</span> ROLES?</h1>
            <p style={{ color: t.muted, maxWidth: 480, marginBottom: 26 }}>Write to me anytime for analytics roles, AI collaborations, or interesting dataset problems.</p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
              <a href={`mailto:${MAIL}`} style={{ ...btnAccent, textDecoration: "none" }}>{MAIL}</a>
              <Ext href={GH} style={{ ...btnOutline, textDecoration: "none" }}>GITHUB →</Ext>
              <Ext href="https://linkedin.com/in/piyush-gupta-b59117261" style={{ ...btnOutline, textDecoration: "none" }}>LINKEDIN →</Ext>
            </div>
          </section>
        )}
      </div>

      <footer style={{ borderTop: `2px solid ${t.accent}`, background: t.bgDeep, padding: "48px 24px", textAlign: "center", marginTop: 40 }}>
        <a href="#home" style={{ fontFamily: "Anton, Impact, sans-serif", fontSize: 38, letterSpacing: ".08em", color: themeKey === "jjk" ? t.accent : t.ink, textDecoration: "none" }}>PIYUSH</a>
        <p style={{ fontSize: 10, fontFamily: "'Space Mono', monospace", letterSpacing: ".36em", color: t.muted, margin: "12px 0 24px" }}>A DATA ANALYST · AI EXPLORER</p>
        <p style={{ fontSize: 10, fontFamily: "'Space Mono', monospace", color: t.muted }}>© 2026 Piyush Gupta · TETSUO · JJK · CSM</p>
      </footer>
    </div>
  );
}
