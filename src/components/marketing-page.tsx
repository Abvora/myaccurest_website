import { useEffect, useState } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight, BarChart3, Check, ChevronDown, FileSpreadsheet, Mail, Menu, MessageCircle,
  MonitorSmartphone, Phone, ReceiptText, ShieldCheck, Sparkles, X,
} from "lucide-react";
import { brand } from "@/config/brand";
import { faqs, industries, moduleStories, navGroups, platformGroups, roles, securityItems } from "@/data/content";
import { Logo } from "./logo";
import { WhatsAppDemoButton } from "./whatsapp-demo-button";
import { getWhatsAppUrl } from "@/lib/whatsapp";
import {
  AreaChart, BarChart, CountValue, Donut, HeroDashboard, Progress, ShowcaseVisual, Spark, showcaseTabs, useTabMeta,
} from "./erp-visuals";

const reveal = { initial: { opacity: 0, y: 28 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "-70px" }, transition: { duration: .6 } };
const tones = ["blue", "violet", "teal", "cyan", "purple"] as const;

function Navbar() {
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll(); window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-inner">
        <Logo />
        <nav className="desktop-nav" aria-label="Main navigation">
          {(["Product", "Solutions", "Modules"] as const).map((item) => (
            <button key={item} onClick={() => setMega(mega === item ? null : item)} aria-expanded={mega === item}>{item}<ChevronDown size={14} /></button>
          ))}
          <a href="#features">Features</a><a href="#about">About Us</a><a href="#contact">Contact Us</a>
        </nav>
        <div className="nav-actions"><WhatsAppDemoButton>Book a Demo</WhatsAppDemoButton></div>
        <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </div>
      <AnimatePresence>{mega && (
        <motion.div className="mega" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
          <div className="container mega-inner">
            <div><span className="mega-kicker">{mega}</span>
              <h3>{mega === "Product" ? "One connected business platform." : mega === "Solutions" ? "Built around how teams work." : "Choose the parts you need."}</h3>
              <p>Sales, purchase, stock, GST, accounts, people and reports in one place.</p>
            </div>
            <div className="mega-links">
              {(mega === "Solutions" ? navGroups.solutions : mega === "Modules" ? navGroups.modules : ["Platform overview", "Business reports", "Role-based access", "Getting started"]).map((x) => (
                <a href={`#${mega === "Modules" ? "modules" : "platform"}`} onClick={() => setMega(null)} key={x}>{x}<ArrowRight size={14} /></a>
              ))}
            </div>
          </div>
        </motion.div>
      )}</AnimatePresence>
      <AnimatePresence>{open && (
        <motion.nav className="mobile-nav" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }}>
          {[["Product", "#platform"], ["Features", "#features"], ["Modules", "#modules"], ["Solutions", "#industries"], ["About Us", "#about"], ["Contact Us", "#contact"]].map(([x, href]) => (
            <a key={x} href={href} onClick={() => setOpen(false)}>{x}</a>
          ))}
          <WhatsAppDemoButton icon>Book a Demo</WhatsAppDemoButton>
        </motion.nav>
      )}</AnimatePresence>
    </header>
  );
}

function ProductShowcase() {
  const [tab, setTab] = useState<(typeof showcaseTabs)[number]>("Sales");
  const meta = useTabMeta(tab);
  return (
    <div className={`showcase tone-${meta.tone}`}>
      <div className="showcase-tabs" role="tablist">
        {showcaseTabs.map((t) => (
          <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}>{t}</button>
        ))}
      </div>
      <div className="showcase-body">
        <AnimatePresence mode="wait">
          <motion.div className="showcase-copy" key={`c-${tab}`} initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 14 }} transition={{ duration: .3 }}>
            <span className="chip">{tab}</span>
            <h3>{meta.head}</h3>
            <p>{meta.text}</p>
            <ul>{meta.points.map((p) => <li key={p}><Check size={15} />{p}</li>)}</ul>
            <WhatsAppDemoButton variant="secondary">See it in a demo</WhatsAppDemoButton>
          </motion.div>
        </AnimatePresence>
        <AnimatePresence mode="wait">
          <motion.div className="showcase-visual" key={`v-${tab}`} initial={{ opacity: 0, y: 18, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: .38 }}>
            <ShowcaseVisual tab={tab} />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

const reportCards = [
  { title: "Sales report", value: 24.5, unit: "₹", suffix: "L", note: "+18.4% vs last year", tone: "blue", spark: [3, 4, 3.4, 5, 4.6, 6.2, 6.8, 7.9] },
  { title: "Expense report", value: 8.2, unit: "₹", suffix: "L", note: "Controlled this quarter", tone: "amber", spark: [2.4, 2.1, 2.6, 2.2, 2.5, 2.1, 2.4, 2.2] },
  { title: "Profit report", value: 16.3, unit: "₹", suffix: "L", note: "+18.4% growth", tone: "emerald", spark: [1.4, 2.1, 1.9, 2.8, 2.6, 3.4, 3.9, 4.6] },
  { title: "Stock report", value: 1248, unit: "", suffix: "", note: "6 items below minimum", tone: "teal", spark: [5, 4.2, 5.4, 4.8, 5.9, 5.2, 6.1, 5.7], decimals: 0 },
  { title: "GST report", value: 3.9, unit: "₹", suffix: "L", note: "Ready for filing", tone: "violet", spark: [1.1, 1.4, 1.2, 1.6, 1.5, 1.8, 1.7, 2.0] },
  { title: "Receivables", value: 4.8, unit: "₹", suffix: "L", note: "18 customers pending", tone: "rose", spark: [3.2, 3.6, 3.1, 4.2, 3.9, 4.6, 4.4, 4.8] },
];

export function MarketingPage() {
  return (
    <>
      <Navbar />
      <main id="top">
        {/* HERO — dark, colorful */}
        <section className="hero">
          <div className="aurora a1" /><div className="aurora a2" /><div className="aurora a3" /><div className="hero-grid" />
          <div className="container hero-content">
            <motion.div className="hero-copy" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65 }}>
              <span className="eyebrow"><Sparkles size={14} /> BUSINESS MANAGEMENT SOFTWARE</span>
              <h1>Run your whole business from <em>one simple screen.</em></h1>
              <p>Sales, purchase, stock, GST bills, accounts, employees and reports — all together, easy to use, made for everyday business work.</p>
              <div className="hero-actions">
                <WhatsAppDemoButton icon>Book a Free Demo</WhatsAppDemoButton>
                <a className="text-link" href="#platform">See the product <ArrowRight size={16} /></a>
              </div>
              <div className="hero-stats">
                {[["7", "Business modules"], ["1", "Place for all work"], ["100%", "GST-ready billing"]].map(([a, b]) => (
                  <div key={b}><strong>{a}</strong><span>{b}</span></div>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 50, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: .9, delay: .15 }}>
              <HeroDashboard />
            </motion.div>
          </div>
        </section>

        {/* TRUST STRIP */}
        <section className="trust-strip">
          <div className="container">
            <p>Everything your business does, in one system</p>
            <div>{["GST-READY BILLING", "ROLE-BASED ACCESS", "BUSINESS REPORTS", "MULTI-COMPANY", "STOCK VISIBILITY"].map((x) => <span key={x}>{x}</span>)}</div>
          </div>
        </section>

        {/* PRODUCT SHOWCASE — dark premium */}
        <section className="section platform" id="platform">
          <div className="glow g1" /><div className="glow g2" />
          <motion.div className="container" {...reveal}>
            <div className="section-head center light">
              <span className="kicker">SEE THE PRODUCT</span>
              <h2>Click any area. See exactly what you get.</h2>
              <p>Real screens from Accurest — simple to read, simple to use.</p>
            </div>
            <ProductShowcase />
          </motion.div>
        </section>

        {/* FEATURES — light, colorful cards */}
        <section className="section features" id="features">
          <motion.div className="container" {...reveal}>
            <div className="section-head center">
              <span className="kicker">FEATURES</span>
              <h2>Easy tools for real business work.</h2>
              <p>Each part does one job well — and they all work together.</p>
            </div>
            <div className="feature-grid" id="modules">
              {moduleStories.map((m, i) => (
                <motion.article className={`feature-card tone-${tones[i % tones.length]}`} key={m.key}
                  initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: .5, delay: i * .07 }}>
                  <span className="f-icon"><m.icon /></span>
                  <span className="kicker">{m.eyebrow}</span>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                  <ul>{m.points.map((p) => <li key={p}><Check size={14} />{p}</li>)}</ul>
                  <div className="f-mini"><Spark data={[3, 4.2, 3.6, 5.4, 5, 6.6, 7.2, 8.4]} color="currentColor" /></div>
                  <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">See how it works <ArrowRight size={15} /></a>
                </motion.article>
              ))}
              <motion.article className="feature-card cta-card" initial={{ opacity: 0, y: 26 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .5, delay: .35 }}>
                <h3>Not sure which modules you need?</h3>
                <p>Tell us how your business works. We will show you the right setup.</p>
                <WhatsAppDemoButton icon>Talk to us</WhatsAppDemoButton>
              </motion.article>
            </div>
          </motion.div>
        </section>

        {/* PROBLEM → SOLUTION */}
        <section className="section problem">
          <motion.div className="container" {...reveal}>
            <div className="section-head center">
              <span className="kicker">IS YOUR WORK SPREAD EVERYWHERE?</span>
              <h2>Still managing your business in different places?</h2>
              <p>Stock in Excel, bills in another software, payment notes on paper and reports that take hours.</p>
            </div>
            <div className="old-tools">
              {[[FileSpreadsheet, "Stock in Excel"], [MessageCircle, "Details in chat"], [ReceiptText, "Bills somewhere else"], [BarChart3, "Reports made by hand"]].map(([Icon, label]: any) => (
                <div key={label}><Icon /><span>{label}</span></div>
              ))}
            </div>
            <div className="connection-line"><span>Accurest brings it together</span></div>
            <div className="connected-flow">
              {["Sales", "Stock", "Purchase", "Accounts", "GST", "Employees", "Reports"].map((x, i) => (
                <div key={x}><span>{x}</span>{i < 6 && <ArrowRight />}</div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* REPORTS — dark premium */}
        <section className="section reports">
          <div className="glow g3" />
          <motion.div className="container" {...reveal}>
            <div className="section-head center light">
              <span className="kicker">KNOW YOUR BUSINESS</span>
              <h2>Powerful reports, ready when you are.</h2>
              <p>Sample views showing the kind of reports Accurest prepares for you.</p>
            </div>
            <div className="report-grid">
              {reportCards.map((r, i) => (
                <motion.div className={`report-card tone-${r.tone}`} key={r.title}
                  initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: .5, delay: i * .06 }}>
                  <span className="rc-title">{r.title}</span>
                  <strong>{r.unit}<CountValue value={r.value} suffix={r.suffix} decimals={r.decimals ?? 1} /></strong>
                  <em>{r.note}</em>
                  <Spark data={r.spark} color="currentColor" />
                </motion.div>
              ))}
            </div>
            <div className="report-wide">
              <div className="rw-card">
                <div className="ui-head light"><span>Income vs expense</span><small>Sample data</small></div>
                <BarChart series={[{ name: "Income", color: "var(--c-emerald)", data: [2.4, 2.9, 2.6, 3.4, 3.1, 3.8, 4.1, 4.4] }, { name: "Expense", color: "var(--c-amber)", data: [0.9, 1.1, 1.0, 1.2, 1.1, 1.3, 1.2, 1.4] }]} />
              </div>
              <div className="rw-card">
                <div className="ui-head light"><span>Monthly revenue</span><small>Sample data</small></div>
                <AreaChart id="rev" data={[4.2, 5.1, 4.8, 6.4, 6.0, 7.6, 8.1, 9.4]} color="var(--c-violet)" color2="var(--c-cyan)" height={200} />
              </div>
            </div>
            <p className="disclaimer">All numbers shown are sample data used to demonstrate the screens.</p>
          </motion.div>
        </section>

        {/* ABOUT */}
        <section className="section about" id="about">
          <motion.div className="container about-grid" {...reveal}>
            <div className="about-visual">
              <div className="about-stack">
                {["Sales", "Purchase", "Stock", "GST", "Accounts", "Employees"].map((x) => <span key={x}>{x}</span>)}
                <strong>ACCUREST</strong>
              </div>
            </div>
            <div className="section-head">
              <span className="kicker">ABOUT ACCUREST</span>
              <h2>Daily business work, managed from one place.</h2>
              <p>Accurest keeps sales, purchase, stock, billing, GST, accounts, employees and reports together — so you never enter the same thing twice.</p>
              <ul className="check-list">
                {["Enter information once", "Find records quickly", "Give each user the right access", "See clear business reports"].map((x) => <li key={x}><Check />{x}</li>)}
              </ul>
              <WhatsAppDemoButton variant="secondary">See How It Works</WhatsAppDemoButton>
            </div>
          </motion.div>
        </section>

        {/* DATA FLOW — gradient */}
        <section className="section data-flow">
          <motion.div className="container" {...reveal}>
            <div className="section-head center light">
              <span className="kicker">ONE CONNECTED FLOW</span>
              <h2>Enter the information once.</h2>
              <p>Everything after that happens automatically.</p>
            </div>
            <div className="flow-track">
              {["Quotation", "Invoice", "Stock", "GST", "Payment", "Accounts", "Reports"].map((x, i) => (
                <motion.div key={x} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}>
                  <span>{String(i + 1).padStart(2, "0")}</span><strong>{x}</strong>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* MODULE AREAS + ROLES */}
        <section className="section areas">
          <motion.div className="container" {...reveal}>
            <div className="section-head center">
              <span className="kicker">EVERYTHING INSIDE</span>
              <h2>Every part of your daily work.</h2>
            </div>
            <div className="area-grid">
              {Object.entries(platformGroups).map(([group, items], i) => (
                <div className={`area-card tone-${tones[i % tones.length]}`} key={group}>
                  <strong>{group}</strong>
                  <div>{items.map((x) => <span key={x}>{x}</span>)}</div>
                </div>
              ))}
            </div>
            <div className="role-grid">
              {roles.map(({ role, area, icon: Icon }) => (
                <div key={role}><Icon /><span><strong>{role}</strong><small>{area}</small></span><ArrowRight /></div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* SECURITY — dark */}
        <section className="section security">
          <motion.div className="container security-grid" {...reveal}>
            <div>
              <span className="shield"><ShieldCheck /></span>
              <div className="section-head light">
                <span className="kicker">BETTER CONTROL</span>
                <h2>Your business information stays under your control.</h2>
                <p>Decide which modules each company and user can see. Keep approvals and access clear.</p>
              </div>
              <div className="sec-progress">
                <Progress value={92} color="var(--c-cyan)" label="Access under control" amount="Role based" />
                <Progress value={100} color="var(--c-emerald)" label="Company data separated" amount="Multi-company" />
              </div>
            </div>
            <div className="security-list">
              {securityItems.map(({ title, icon: Icon }) => <div key={title}><Icon /><span>{title}</span><Check /></div>)}
            </div>
          </motion.div>
        </section>

        {/* INDUSTRIES */}
        <section className="section industries" id="industries">
          <motion.div className="container" {...reveal}>
            <div className="section-head center">
              <span className="kicker">BUSINESS TYPES</span>
              <h2>Built for the way your business works.</h2>
              <p>Use the modules that match your daily work.</p>
            </div>
            <div className="industry-grid">
              {industries.map(({ name, text, icon: Icon }, i) => (
                <motion.article className={`tone-${tones[i % tones.length]}`} key={name}
                  initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .45, delay: i * .06 }}>
                  <Icon /><h3>{name}</h3><p>{text}</p>
                  <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">Ask for a demo <ArrowRight /></a>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </section>

        {/* ANYWHERE */}
        <section className="section anywhere">
          <motion.div className="container anywhere-grid" {...reveal}>
            <div className="device-scene">
              <div className="desktop-device"><span /><div /><div /></div>
              <div className="mobile-device"><span /><div /><i /><i /><i /></div>
            </div>
            <div className="section-head light">
              <span className="kicker">USE IT FROM YOUR BROWSER</span>
              <h2>Check your business even when you are away.</h2>
              <p>Accurest works in a web browser on desktop, tablet and mobile. Each user sees only what their role allows.</p>
              <div className="inline-points"><span><MonitorSmartphone />Mobile friendly</span><span><ShieldCheck />Controlled access</span></div>
              <div className="mini-donut"><Donut label="Work covered" center="100%" slices={[{ name: "Sales", value: 30, color: "var(--c-blue)" }, { name: "Purchase", value: 22, color: "var(--c-violet)" }, { name: "Stock", value: 26, color: "var(--c-teal)" }, { name: "People", value: 22, color: "var(--c-purple)" }]} /></div>
            </div>
          </motion.div>
        </section>

        {/* STEPS */}
        <section className="section implementation">
          <motion.div className="container" {...reveal}>
            <div className="section-head center"><span className="kicker">GETTING STARTED</span><h2>From setup to daily use.</h2></div>
            <div className="steps">
              {["Understand your work", "Configure modules", "Import your data", "Set user access", "Train your team", "Start using"].map((x, i) => (
                <motion.div key={x} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .06 }}>
                  <span>{i + 1}</span><strong>{x}</strong>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* FAQ */}
        <section className="section faq" id="resources">
          <motion.div className="container faq-grid" {...reveal}>
            <div className="section-head">
              <span className="kicker">COMMON QUESTIONS</span>
              <h2>Simple answers about Accurest.</h2>
              <p>Have a different question? Talk to us on WhatsApp.</p>
              <WhatsAppDemoButton icon>Ask on WhatsApp</WhatsAppDemoButton>
            </div>
            <Accordion.Root type="single" collapsible className="faq-list">
              {faqs.map(([q, a], i) => (
                <Accordion.Item value={`q-${i}`} key={q}>
                  <Accordion.Header><Accordion.Trigger>{q}<ChevronDown /></Accordion.Trigger></Accordion.Header>
                  <Accordion.Content>{a}</Accordion.Content>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </motion.div>
        </section>

        {/* CONTACT */}
        <section className="section contact" id="contact">
          <motion.div className="container contact-grid" {...reveal}>
            <div className="section-head light">
              <span className="kicker">CONTACT US</span>
              <h2>Let&apos;s talk about your business.</h2>
              <p>Tell us what you want to manage better. We&apos;ll show you how Accurest can help.</p>
              <WhatsAppDemoButton icon>Book a Free Demo</WhatsAppDemoButton>
            </div>
            <div className="contact-card">
              <span>YOUR ACCUREST CONTACT</span>
              <h3>{brand.contactPerson}</h3>
              <a href={`tel:${brand.contactPhoneDial}`}><Phone />{brand.contactPhone}</a>
              <a href={`mailto:${brand.contactEmail}`}><Mail />{brand.contactEmail}</a>
              <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer"><MessageCircle />WhatsApp Us</a>
              <div>
                <a className="button secondary" href={`tel:${brand.contactPhoneDial}`}>Call Us</a>
                <a className="button secondary" href={`mailto:${brand.contactEmail}`}>Email Us</a>
              </div>
            </div>
          </motion.div>
        </section>

        {/* FINAL CTA */}
        <section className="final-cta">
          <div className="container">
            <span className="kicker">EVERYTHING IN ONE PLACE</span>
            <h2>Ready to make your business easier to manage?</h2>
            <p>Sales, purchase, stock, billing, accounts, employees and reports — connected in one system.</p>
            <div>
              <WhatsAppDemoButton icon>Book a Demo on WhatsApp</WhatsAppDemoButton>
              <a href={`tel:${brand.contactPhoneDial}`} className="button ghost">Call {brand.contactPerson} <Phone /></a>
            </div>
          </div>
        </section>
      </main>

      <a className="mobile-whatsapp" href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer" aria-label="Book demo on WhatsApp"><MessageCircle />Book Demo on WhatsApp</a>

      <footer>
        <div className="footer-glow" />
        <div className="container footer-grid new-footer">
          <div>
            <Logo inverse />
            <p>Simple, powerful business management software to manage your business from one place.</p>
            <div className="footer-social">
              <a href={getWhatsAppUrl()} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              <a href={`tel:${brand.contactPhoneDial}`}>Call</a>
              <a href={`mailto:${brand.contactEmail}`}>Email</a>
            </div>
          </div>
          <div><strong>Product</strong>{["Features", "Sales", "Purchase", "Stock", "GST & Billing", "Accounts", "HR & Payroll", "Reports"].map((x) => <a href="#features" key={x}>{x}</a>)}</div>
          <div><strong>Solutions</strong>{["Manufacturing", "Trading", "Retail", "Wholesale", "Distribution", "Services"].map((x) => <a href="#industries" key={x}>{x}</a>)}</div>
          <div><strong>Company</strong><a href="#about">About Us</a><a href="#contact">Contact Us</a></div>
          <div><strong>Contact</strong><span>{brand.contactPerson}</span><a href={`tel:${brand.contactPhoneDial}`}>{brand.contactPhone}</a><a href={`mailto:${brand.contactEmail}`}>{brand.contactEmail}</a></div>
        </div>
        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} {brand.name}. All rights reserved.</span>
          <span><a href="#top">Privacy Policy</a> · <a href="#top">Terms &amp; Conditions</a></span>
        </div>
      </footer>
    </>
  );
}
