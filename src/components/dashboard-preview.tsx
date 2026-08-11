"use client";
import { Bell, Boxes, ChevronDown, CircleAlert, IndianRupee, Search, ShoppingCart, Truck, UsersRound } from "lucide-react";

const kpis = [
  { label: "Revenue", value: "₹12.4L", trend: "+12.8%", icon: IndianRupee },
  { label: "Sales", value: "₹8.7L", trend: "+8.4%", icon: ShoppingCart },
  { label: "Purchase", value: "₹3.2L", trend: "This month", icon: Truck },
  { label: "Inventory", value: "1,248", trend: "Items", icon: Boxes },
];

export function DashboardPreview() {
  return <div className="dashboard-shell" aria-label="Illustrative Accurest business management dashboard preview">
    <aside className="dash-side"><div className="dash-logo">A</div>{["Overview", "Sales", "Purchase", "Inventory", "Finance", "People", "Reports"].map((x, i) => <div className={`dash-nav ${i === 0 ? "active" : ""}`} key={x}><span />{x}</div>)}</aside>
    <div className="dash-main">
      <header className="dash-top"><div className="dash-search"><Search size={13}/> Search business data</div><div className="dash-tools"><Bell size={15}/><div className="avatar">RK</div><span>Riya Kapoor</span><ChevronDown size={13}/></div></header>
      <div className="dash-content"><div className="dash-heading"><div><span>Business overview</span><strong>Good morning, Riya</strong></div><button>01–31 August <ChevronDown size={12}/></button></div>
        <div className="kpi-grid">{kpis.map(({ label, value, trend, icon: Icon }) => <div className="kpi" key={label}><div className="kpi-top"><span>{label}</span><Icon size={16}/></div><strong>{value}</strong><small>{trend}</small></div>)}</div>
        <div className="dash-grid"><div className="chart-card"><div className="card-head"><span>Revenue & purchases</span><small>Last 8 months</small></div><div className="chart"><div className="chart-lines"><i/><i/><i/></div><svg viewBox="0 0 640 190" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5568d9" stopOpacity=".24"/><stop offset="1" stopColor="#5568d9" stopOpacity="0"/></linearGradient></defs><path d="M0 155 C80 148, 90 102, 160 118 S250 74, 320 96 S425 42, 480 65 S570 26,640 36 L640 190 L0 190Z" fill="url(#area)"/><path d="M0 155 C80 148, 90 102, 160 118 S250 74, 320 96 S425 42, 480 65 S570 26,640 36" fill="none" stroke="#5568d9" strokeWidth="4"/><path d="M0 168 C90 156, 120 145, 180 154 S280 118, 350 136 S455 103, 520 112 S600 86,640 95" fill="none" stroke="#21a179" strokeWidth="3" strokeDasharray="7 7"/></svg><div className="months">{["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug"].map(x=><span key={x}>{x}</span>)}</div></div></div>
          <div className="alert-card"><div className="card-head"><span>Attention needed</span><small>4 items</small></div><div className="outstanding"><span>Outstanding payments</span><strong>₹4.8L</strong><small>Across 18 customers</small></div>{[["Aluminium profile","12 remaining"],["Packing material","Below minimum"],["Invoice approvals","6 pending"]].map(([a,b],i)=><div className="alert-row" key={a}>{i<2?<CircleAlert size={15}/>:<UsersRound size={15}/>}<span><b>{a}</b><small>{b}</small></span></div>)}</div>
        </div>
      </div>
    </div>
  </div>;
}
