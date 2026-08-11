import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  ArrowDownRight, ArrowUpRight, Bell, Boxes, CalendarCheck, CircleAlert, FileText,
  IndianRupee, Search, ShoppingCart, TrendingUp, Truck, UsersRound, Wallet,
} from "lucide-react";

/* ---------------- count up ---------------- */
export function useCountUp(target: number, duration = 1200) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setValue(target); return; }
    let raf = 0; const start = performance.now();
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      setValue(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, duration]);
  return { ref, value };
}

export function CountValue({ value, prefix = "", suffix = "", decimals = 1 }: { value: number; prefix?: string; suffix?: string; decimals?: number }) {
  const { ref, value: v } = useCountUp(value);
  return <span ref={ref}>{prefix}{v.toFixed(decimals)}{suffix}</span>;
}

/* ---------------- charts ---------------- */
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function AreaChart({ data, labels = MONTHS, color = "var(--c-blue)", color2 = "var(--c-cyan)", unit = "₹", suffix = "L", height = 190, id = "a" }: {
  data: number[]; labels?: string[]; color?: string; color2?: string; unit?: string; suffix?: string; height?: number; id?: string;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const w = 640, h = height, pad = 14;
  const max = Math.max(...data) * 1.15, min = 0;
  const pts = data.map((d, i) => [pad + (i * (w - pad * 2)) / (data.length - 1), h - pad - ((d - min) / (max - min)) * (h - pad * 2)] as const);
  const line = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  const area = `${line} L ${w - pad} ${h} L ${pad} ${h} Z`;
  return (
    <div className="chart-wrap" onMouseLeave={() => setHover(null)}>
      <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="chart-svg" role="img" aria-label="Sample trend chart">
        <defs>
          <linearGradient id={`grad-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor={color} stopOpacity=".45" /><stop offset="1" stopColor={color} stopOpacity="0" />
          </linearGradient>
          <linearGradient id={`stroke-${id}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={color} /><stop offset="1" stopColor={color2} />
          </linearGradient>
        </defs>
        {[0.25, 0.5, 0.75].map((g) => <line key={g} x1="0" x2={w} y1={h * g} y2={h * g} className="chart-grid" />)}
        <motion.path d={area} fill={`url(#grad-${id})`} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: .3 }} />
        <motion.path d={line} fill="none" stroke={`url(#stroke-${id})`} strokeWidth="3.5" strokeLinecap="round" vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true }} transition={{ duration: 1.3, ease: "easeInOut" }} />
        {hover !== null && <line x1={pts[hover]![0]} x2={pts[hover]![0]} y1="0" y2={h} className="chart-cursor" />}
        {pts.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={hover === i ? 7 : 4} fill={color2} className="chart-dot" />)}
      </svg>
      <div className="chart-hit">
        {data.map((d, i) => (
          <button key={i} type="button" className={hover === i ? "on" : ""} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} aria-label={`${labels[i]}: ${unit}${d}${suffix}`}>
            <span className="tip">{labels[i]}<b>{unit}{d}{suffix}</b></span>
          </button>
        ))}
      </div>
      <div className="chart-x">{labels.slice(0, data.length).map((m) => <span key={m}>{m}</span>)}</div>
    </div>
  );
}

export function BarChart({ series, labels = MONTHS, unit = "₹", suffix = "L", height = 180 }: {
  series: { name: string; color: string; data: number[] }[]; labels?: string[]; unit?: string; suffix?: string; height?: number;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(...series.flatMap((s) => s.data)) * 1.12;
  return (
    <div className="bars" style={{ height }} onMouseLeave={() => setHover(null)}>
      {labels.slice(0, series[0]!.data.length).map((m, i) => (
        <div key={m} className={`bar-col ${hover === i ? "on" : ""}`} onMouseEnter={() => setHover(i)} onFocus={() => setHover(i)} tabIndex={0}>
          <div className="bar-stack">
            {series.map((s) => (
              <motion.i key={s.name} style={{ background: s.color }} initial={{ height: 0 }} whileInView={{ height: `${(s.data[i]! / max) * 100}%` }}
                viewport={{ once: true }} transition={{ duration: .8, delay: i * .05, ease: "easeOut" }} />
            ))}
          </div>
          <span className="bar-label">{m}</span>
          <div className="bar-tip">
            <strong>{m}</strong>
            {series.map((s) => <span key={s.name}><i style={{ background: s.color }} />{s.name}<b>{unit}{s.data[i]}{suffix}</b></span>)}
          </div>
        </div>
      ))}
    </div>
  );
}

export function Donut({ slices, label, center }: { slices: { name: string; value: number; color: string }[]; label: string; center: string }) {
  const total = slices.reduce((a, s) => a + s.value, 0);
  const [hover, setHover] = useState<number | null>(null);
  const r = 54, c = 2 * Math.PI * r;
  let acc = 0;
  const arcs = slices.map((s) => { const dash = (s.value / total) * c; const o = acc; acc += dash; return { ...s, dash, o }; });
  return (
    <div className="donut">
      <svg viewBox="0 0 140 140" aria-label={label}>
        <circle cx="70" cy="70" r={r} className="donut-track" />
        {arcs.map((a, i) => (
          <motion.circle key={a.name} cx="70" cy="70" r={r} stroke={a.color} className={`donut-arc ${hover === i ? "on" : ""}`}
            strokeDasharray={`${a.dash} ${c}`} strokeDashoffset={-a.o} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}
            initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: .5, delay: i * .12 }} />
        ))}
      </svg>
      <div className="donut-center"><strong>{hover === null ? center : `${Math.round((slices[hover]!.value / total) * 100)}%`}</strong><small>{hover === null ? label : slices[hover]!.name}</small></div>
      <ul className="donut-legend">
        {slices.map((s, i) => <li key={s.name} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}><i style={{ background: s.color }} />{s.name}<b>{Math.round((s.value / total) * 100)}%</b></li>)}
      </ul>
    </div>
  );
}

export function Spark({ data, color }: { data: number[]; color: string }) {
  const max = Math.max(...data), min = Math.min(...data);
  const pts = data.map((d, i) => `${(i * 120) / (data.length - 1)},${34 - ((d - min) / (max - min || 1)) * 28}`).join(" ");
  return <svg className="spark" viewBox="0 0 120 38" preserveAspectRatio="none"><polyline points={pts} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" /></svg>;
}

export function Progress({ value, color, label, amount }: { value: number; color: string; label: string; amount: string }) {
  return (
    <div className="prog">
      <div className="prog-top"><span>{label}</span><b>{amount}</b></div>
      <div className="prog-track"><motion.i style={{ background: color }} initial={{ width: 0 }} whileInView={{ width: `${value}%` }} viewport={{ once: true }} transition={{ duration: 1, ease: "easeOut" }} /></div>
    </div>
  );
}

/* ---------------- hero dashboard composition ---------------- */
const heroKpis = [
  { label: "Revenue", value: "₹12.4L", trend: "+12.8%", icon: IndianRupee, tone: "blue" },
  { label: "Sales", value: "₹8.7L", trend: "+8.4%", icon: ShoppingCart, tone: "cyan" },
  { label: "Purchase", value: "₹3.2L", trend: "This month", icon: Truck, tone: "violet" },
  { label: "Stock items", value: "1,248", trend: "In list", icon: Boxes, tone: "emerald" },
];

export function HeroDashboard() {
  return (
    <div className="hero-stage">
      <div className="float-card fc-revenue"><span className="fc-ico up"><TrendingUp size={15} /></span><div><small>Revenue this month</small><strong>₹12.4L</strong></div><em className="pos">+12.8%</em></div>
      <div className="float-card fc-sale"><span className="fc-ico blue"><ShoppingCart size={15} /></span><div><small>New sale invoice</small><strong>₹1,84,500</strong></div></div>
      <div className="float-card fc-expense"><span className="fc-ico warn"><Wallet size={15} /></span><div><small>Expense today</small><strong>₹42,300</strong></div><em className="neg"><ArrowDownRight size={13} />4.1%</em></div>
      <div className="float-card fc-alert"><span className="fc-ico rose"><CircleAlert size={15} /></span><div><small>Low stock alert</small><strong>6 products</strong></div></div>

      <div className="dashboard-shell" aria-label="Sample Accurest dashboard preview">
        <aside className="dash-side">
          <div className="dash-logo">A</div>
          {["Overview", "Sales", "Purchase", "Stock", "GST", "Accounts", "People", "Reports"].map((x, i) => (
            <div className={`dash-nav ${i === 0 ? "active" : ""}`} key={x}><span />{x}</div>
          ))}
        </aside>
        <div className="dash-main">
          <header className="dash-top">
            <div className="dash-search"><Search size={13} /> Search business data</div>
            <div className="dash-tools"><Bell size={15} /><div className="avatar">RK</div><span>Riya Kapoor</span></div>
          </header>
          <div className="dash-content">
            <div className="dash-heading"><div><span>Business overview</span><strong>Good morning, Riya</strong></div><button type="button">01–31 August</button></div>
            <div className="kpi-grid">
              {heroKpis.map(({ label, value, trend, icon: Icon, tone }) => (
                <div className={`kpi tone-${tone}`} key={label}>
                  <div className="kpi-top"><span>{label}</span><Icon size={15} /></div>
                  <strong>{value}</strong><small>{trend}</small>
                </div>
              ))}
            </div>
            <div className="dash-grid">
              <div className="chart-card">
                <div className="card-head"><span>Sales &amp; purchase</span><small>Last 8 months</small></div>
                <AreaChart id="hero" data={[4.2, 5.1, 4.8, 6.4, 6.0, 7.6, 8.1, 9.4]} labels={MONTHS.slice(0, 8)} height={170} />
              </div>
              <div className="side-card">
                <div className="card-head"><span>Payments</span></div>
                <Donut label="Collected" center="72%" slices={[{ name: "Collected", value: 72, color: "var(--c-emerald)" }, { name: "Pending", value: 20, color: "var(--c-amber)" }, { name: "Overdue", value: 8, color: "var(--c-rose)" }]} />
              </div>
            </div>
            <div className="dash-rows">
              {[["Invoice TAX-2091", "Sharma Traders", "Paid", "₹72,800", "ok"], ["Purchase PO-3390", "Nova Steel", "Received", "₹1,12,400", "info"], ["Invoice TAX-2092", "Krishna Agro", "Pending", "₹45,000", "warn"]].map(([a, b, c, d, t]) => (
                <div key={a}><span className="row-ico"><FileText size={13} /></span><b>{a}</b><em>{b}</em><i className={`pill ${t}`}>{c}</i><strong>{d}</strong></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------- product showcase tabs ---------------- */
type TabKey = "Sales" | "Purchase" | "Inventory" | "GST" | "Reports" | "People";

const tabMeta: Record<TabKey, { tone: string; head: string; text: string; points: string[] }> = {
  Sales: { tone: "blue", head: "Make bills and follow up on payments", text: "Create quotations and invoices, see who paid and who did not, and check your sales any time.", points: ["Quotation to invoice", "Payment status", "Customer history"] },
  Purchase: { tone: "violet", head: "Know what you buy and from whom", text: "Keep supplier details, purchase orders and pending payments together in one screen.", points: ["Purchase orders", "Supplier ledger", "Pending payments"] },
  Inventory: { tone: "teal", head: "Always know how much stock you have", text: "Stock goes up when you purchase and goes down when you sell. Get alerts before items finish.", points: ["Live stock", "Stock movement", "Low stock alerts"] },
  GST: { tone: "cyan", head: "Simple GST bills, ready for filing", text: "CGST, SGST and IGST are calculated for you. Print or share the bill in seconds.", points: ["GST invoice", "Tax summary", "GST reports"] },
  Reports: { tone: "indigo", head: "See how your business is doing", text: "Sales, purchase, profit, expense and stock reports are ready whenever you want them.", points: ["Profit & loss", "Sales & purchase", "Stock reports"] },
  People: { tone: "purple", head: "Employees, attendance and salary", text: "Keep staff details, attendance, leave and salary in the same system—no paper registers.", points: ["Attendance", "Leave", "Payroll"] },
};

export const showcaseTabs = Object.keys(tabMeta) as TabKey[];

export function ShowcaseVisual({ tab }: { tab: TabKey }) {
  if (tab === "Sales") return <SalesVisual />;
  if (tab === "Purchase") return <PurchaseVisual />;
  if (tab === "Inventory") return <StockVisual />;
  if (tab === "GST") return <InvoiceVisual />;
  if (tab === "People") return <PeopleVisual />;
  return <ReportsVisual />;
}

export function useTabMeta(tab: TabKey) { return useMemo(() => tabMeta[tab], [tab]); }

export function SalesVisual() {
  return (
    <div className="ui-card">
      <div className="ui-head"><span>Sales overview</span><small>Sample screen</small></div>
      <div className="ui-kpis">
        <div className="tone-blue"><small>Sales this month</small><strong>₹<CountValue value={8.7} suffix="L" /></strong><em className="pos"><ArrowUpRight size={12} />8.4%</em></div>
        <div className="tone-emerald"><small>Payment received</small><strong>₹<CountValue value={6.2} suffix="L" /></strong><em className="pos"><ArrowUpRight size={12} />5.2%</em></div>
        <div className="tone-amber"><small>Pending</small><strong>₹<CountValue value={2.5} suffix="L" /></strong><em>18 customers</em></div>
      </div>
      <AreaChart id="sales" data={[3.9, 4.6, 4.1, 5.7, 5.2, 6.8, 7.4, 8.7]} labels={MONTHS.slice(0, 8)} height={165} />
      <div className="ui-rows">
        {[["Sharma Traders", "TAX-2091", "Paid", "₹72,800", "ok"], ["Krishna Agro", "TAX-2092", "Pending", "₹45,000", "warn"], ["Nova Retail", "TAX-2093", "Paid", "₹1,18,600", "ok"]].map(([a, b, c, d, t]) => (
          <div key={b}><b>{a}</b><em>{b}</em><i className={`pill ${t}`}>{c}</i><strong>{d}</strong></div>
        ))}
      </div>
    </div>
  );
}

export function PurchaseVisual() {
  return (
    <div className="ui-card">
      <div className="ui-head"><span>Purchase overview</span><small>Sample screen</small></div>
      <div className="ui-kpis">
        <div className="tone-violet"><small>Purchase</small><strong>₹<CountValue value={3.2} suffix="L" /></strong><em>This month</em></div>
        <div className="tone-blue"><small>Orders</small><strong><CountValue value={46} decimals={0} /></strong><em>12 open</em></div>
        <div className="tone-rose"><small>Payable</small><strong>₹<CountValue value={1.4} suffix="L" /></strong><em>7 suppliers</em></div>
      </div>
      <BarChart series={[{ name: "Purchase", color: "var(--c-violet)", data: [2.1, 2.6, 2.2, 3.1, 2.8, 3.4, 3.0, 3.2] }, { name: "Paid", color: "var(--c-cyan)", data: [1.6, 2.0, 1.9, 2.4, 2.3, 2.7, 2.5, 2.6] }]} labels={MONTHS.slice(0, 8)} />
      <div className="ui-rows">
        {[["Nova Steel Pvt Ltd", "PO-3390", "Received", "₹1,12,400", "ok"], ["Sai Packaging", "PO-3391", "In transit", "₹38,900", "info"], ["Metro Chemicals", "PO-3392", "Pending", "₹64,200", "warn"]].map(([a, b, c, d, t]) => (
          <div key={b}><b>{a}</b><em>{b}</em><i className={`pill ${t}`}>{c}</i><strong>{d}</strong></div>
        ))}
      </div>
    </div>
  );
}

export function StockVisual() {
  return (
    <div className="ui-card">
      <div className="ui-head"><span>Stock movement</span><small>Sample screen</small></div>
      <div className="stock-flow">
        <div className="sf-node tone-violet"><Truck size={17} /><strong>Purchase</strong><small>+ 400 pcs</small></div>
        <div className="sf-arrow up"><i /><span>Stock in</span></div>
        <div className="sf-node sf-center"><Boxes size={19} /><strong>1,248</strong><small>Items in stock</small></div>
        <div className="sf-arrow down"><i /><span>Stock out</span></div>
        <div className="sf-node tone-blue"><ShoppingCart size={17} /><strong>Sale</strong><small>− 260 pcs</small></div>
      </div>
      <div className="stock-list">
        {[["Aluminium profile 40mm", 18, "var(--c-rose)", "Low stock"], ["Packing carton (L)", 46, "var(--c-amber)", "Reorder soon"], ["Steel bracket S2", 82, "var(--c-emerald)", "Healthy"], ["Fastener kit A", 68, "var(--c-teal)", "Healthy"]].map(([n, v, c, s]: any) => (
          <div key={n}><span>{n}<em>{s}</em></span><div className="prog-track"><motion.i style={{ background: c }} initial={{ width: 0 }} whileInView={{ width: `${v}%` }} viewport={{ once: true }} transition={{ duration: .9 }} /></div><b>{v}%</b></div>
        ))}
      </div>
    </div>
  );
}

export function InvoiceVisual() {
  return (
    <div className="ui-card invoice">
      <div className="inv-top"><div><strong>TAX INVOICE</strong><small>TAX-2091 · 12 Aug</small></div><span className="inv-brand">A</span></div>
      <div className="inv-party"><div><small>Billed to</small><b>Sharma Traders</b><em>GSTIN 24ABCDE1234F1Z5</em></div><div><small>Place of supply</small><b>Gujarat</b><em>Payment: 15 days</em></div></div>
      <div className="inv-table">
        <div className="inv-row head"><span>Item</span><span>Qty</span><span>Rate</span><span>Amount</span></div>
        {[["Aluminium profile 40mm", "120", "₹640", "₹76,800"], ["Steel bracket S2", "80", "₹310", "₹24,800"], ["Fastener kit A", "40", "₹185", "₹7,400"]].map((r) => (
          <div className="inv-row" key={r[0]}><span>{r[0]}</span><span>{r[1]}</span><span>{r[2]}</span><span>{r[3]}</span></div>
        ))}
      </div>
      <div className="inv-tax">
        <div><span>Taxable value</span><b>₹1,09,000</b></div>
        <div className="tone-cyan"><span>CGST 9%</span><b>₹9,810</b></div>
        <div className="tone-violet"><span>SGST 9%</span><b>₹9,810</b></div>
        <div className="inv-total"><span>Total</span><b>₹1,28,620</b></div>
      </div>
    </div>
  );
}

export function ReportsVisual() {
  return (
    <div className="ui-card">
      <div className="ui-head"><span>Profit &amp; loss</span><small>Sample screen</small></div>
      <div className="ui-kpis">
        <div className="tone-emerald"><small>Income</small><strong>₹<CountValue value={24.5} suffix="L" /></strong><em className="pos"><ArrowUpRight size={12} />14%</em></div>
        <div className="tone-amber"><small>Expense</small><strong>₹<CountValue value={8.2} suffix="L" /></strong><em>This year</em></div>
        <div className="tone-indigo"><small>Profit</small><strong>₹<CountValue value={16.3} suffix="L" /></strong><em className="pos"><ArrowUpRight size={12} />18.4%</em></div>
      </div>
      <BarChart series={[{ name: "Income", color: "var(--c-emerald)", data: [2.4, 2.9, 2.6, 3.4, 3.1, 3.8, 4.1, 4.4] }, { name: "Expense", color: "var(--c-amber)", data: [0.9, 1.1, 1.0, 1.2, 1.1, 1.3, 1.2, 1.4] }]} labels={MONTHS.slice(0, 8)} />
      <div className="report-chips">{["Sales report", "Purchase report", "Stock report", "GST report", "Customer report", "Supplier report"].map((x) => <span key={x}>{x}</span>)}</div>
    </div>
  );
}

export function PeopleVisual() {
  const days = Array.from({ length: 28 }, (_, i) => (i % 7 === 6 ? "off" : i % 11 === 3 ? "leave" : "present"));
  return (
    <div className="ui-card">
      <div className="ui-head"><span>People &amp; payroll</span><small>Sample screen</small></div>
      <div className="people-row">
        {[["RK", "Riya Kapoor", "Accounts"], ["AM", "Amit Mehta", "Store"], ["SP", "Sneha Patel", "Sales"]].map(([a, b, c]) => (
          <div key={b}><span className="avatar">{a}</span><div><b>{b}</b><small>{c}</small></div><i className="pill ok">Present</i></div>
        ))}
      </div>
      <div className="attendance">
        <div className="att-head"><span><CalendarCheck size={14} /> August attendance</span><small>26 present · 1 leave</small></div>
        <div className="att-grid">{days.map((d, i) => <motion.i key={i} className={d} initial={{ opacity: 0, scale: .5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * .012 }} />)}</div>
      </div>
      <div className="payroll">
        <Progress value={78} color="var(--c-purple)" label="Salary processed" amount="₹4,82,000" />
        <Progress value={12} color="var(--c-amber)" label="Advance / deduction" amount="₹64,500" />
        <div className="payroll-foot"><UsersRound size={15} /> 34 employees · payroll ready for August</div>
      </div>
    </div>
  );
}
