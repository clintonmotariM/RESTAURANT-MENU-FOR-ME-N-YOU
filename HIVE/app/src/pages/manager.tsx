import React, { useState } from "react";
import { useNavigate } from "react-router";
import { trpc } from "@/providers/trpc";

const S = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,700;1,400&family=Nunito:wght@400;600;700;800;900&family=Roboto+Mono:wght@400;600;700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{--honey:#FFB800;--amber:#FF9500;--mint:#4ECDC4;--jam:#C41E3A;--cream:#FFF9F0;--kraft:#F5F0E8;--choco:#3D2817;--steel:#6B6B6B;--frost:#fff;}
@keyframes bounceIn{0%{opacity:0;transform:translateY(14px)scale(.97)}60%{opacity:1;transform:translateY(-3px)scale(1.01)}100%{opacity:1;transform:translateY(0)scale(1)}}
@keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
@keyframes slideDown{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}
@keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
@keyframes countIn{from{transform:scale(1.3);opacity:0}to{transform:scale(1);opacity:1}}
@keyframes barGrow{from{width:0}to{width:var(--w)}}
@keyframes heatIn{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:scale(1)}}
@keyframes liveBlip{0%,100%{opacity:1}50%{opacity:.3}}
html,body{height:100%;overflow:hidden;background:#1a0d06;font-family:'Nunito',sans-serif;}
.app{height:100vh;overflow:hidden;display:flex;flex-direction:column;background:var(--cream);max-width:1100px;margin:0 auto;box-shadow:0 0 80px rgba(0,0,0,.5);}
.hexbg{position:fixed;inset:0;pointer-events:none;z-index:0;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='54' height='46'%3E%3Cpath d='M27 2L52 15L52 31L27 44L2 31L2 15Z' fill='none' stroke='%23FFB800' stroke-width='.55' opacity='.07'/%3E%3C/svg%3E");background-size:54px 46px;}

.layout{display:flex;flex:1;overflow:hidden;position:relative;z-index:1;}

/* SIDEBAR */
.sidebar{width:220px;flex-shrink:0;background:var(--choco);display:flex;flex-direction:column;overflow:hidden;}
.sb-brand{padding:20px 18px 16px;border-bottom:1px solid rgba(255,255,255,.08);}
.sb-logo{font-size:28px;}
.sb-title{font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:700;color:#fff;margin-top:2px;}
.sb-sub{font-size:10px;color:rgba(255,255,255,.4);font-weight:700;letter-spacing:.5px;margin-top:2px;}
.sb-nav{flex:1;padding:12px 10px;overflow-y:auto;}
.sb-section{font-size:9px;font-weight:900;color:rgba(255,255,255,.3);letter-spacing:.8px;text-transform:uppercase;padding:10px 8px 5px;}
.nav-btn{width:100%;display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;border:none;background:transparent;cursor:pointer;transition:background .18s;text-align:left;margin-bottom:2px;font-family:'Nunito',sans-serif;}
.nav-btn:hover{background:rgba(255,255,255,.07);}
.nav-btn.on{background:rgba(255,184,0,.18);border:1px solid rgba(255,184,0,.28);}
.nav-icon{font-size:17px;flex-shrink:0;}
.nav-label{font-size:13px;font-weight:700;color:rgba(255,255,255,.7);}
.nav-btn.on .nav-label{color:var(--honey);}
.nav-badge{margin-left:auto;background:var(--jam);color:#fff;border-radius:8px;font-size:9px;font-weight:900;padding:2px 6px;}
.sb-footer{padding:14px 18px;border-top:1px solid rgba(255,255,255,.08);}
.sf-waiter{display:flex;align-items:center;gap:8px;}
.sf-av{width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,var(--honey),var(--amber));display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:900;color:#fff;}
.sf-name{font-size:13px;font-weight:700;color:rgba(255,255,255,.8);}
.sf-role{font-size:10px;color:rgba(255,255,255,.4);}

/* MAIN */
.main{flex:1;overflow:hidden;display:flex;flex-direction:column;}
.top-bar{background:#fff;border-bottom:1px solid rgba(255,184,0,.12);padding:0 22px;height:58px;display:flex;align-items:center;gap:12px;flex-shrink:0;}
.tb-title{font-family:'Cormorant Garamond',serif;font-size:22px;font-weight:700;color:var(--choco);}
.tb-spacer{flex:1;}
.tb-live{display:flex;align-items:center;gap:6px;background:rgba(78,205,196,.1);padding:5px 12px;border-radius:20px;border:1px solid rgba(78,205,196,.25);}
.live-dot{width:7px;height:7px;border-radius:50%;background:var(--mint);animation:liveBlip 1.2s ease-in-out infinite;}
.tb-date{font-size:12px;color:var(--steel);font-family:'Roboto Mono',monospace;}
.tb-btn{width:36px;height:36px;border-radius:18px;border:none;background:transparent;cursor:pointer;font-size:17px;display:flex;align-items:center;justify-content:center;transition:background .2s;position:relative;}
.tb-btn:hover{background:rgba(255,184,0,.1);}
.tb-badge{position:absolute;top:-1px;right:-1px;background:var(--jam);color:#fff;border-radius:50%;width:15px;height:15px;font-size:8px;font-weight:900;display:flex;align-items:center;justify-content:center;}
.content{flex:1;overflow-y:auto;padding:20px 22px 30px;scrollbar-width:thin;scrollbar-color:rgba(255,184,0,.3) transparent;}
.content::-webkit-scrollbar{width:4px}
.content::-webkit-scrollbar-thumb{background:rgba(255,184,0,.3);border-radius:2px}

/* SECTION HEADER */
.sec-hdr{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;}
.sec-title{font-family:'Cormorant Garamond',serif;font-size:24px;font-weight:700;color:var(--choco);}
.sec-sub{font-size:12px;color:var(--steel);margin-top:2px;}
.ghost-btn{padding:8px 16px;border-radius:20px;border:1.5px solid rgba(255,184,0,.35);background:transparent;color:var(--choco);font-family:'Nunito',sans-serif;font-size:12px;font-weight:700;cursor:pointer;transition:all .2s;}
.ghost-btn:hover{background:var(--honey);color:#fff;border-color:var(--honey);}
.cta-btn{padding:9px 18px;border-radius:20px;border:none;background:linear-gradient(135deg,var(--honey),#FF6B35);color:#fff;font-family:'Nunito',sans-serif;font-size:12px;font-weight:900;cursor:pointer;transition:transform .15s;}
.cta-btn:active{transform:scale(.97);}

/* METRIC CARDS */
.metrics-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:20px;}
@media(max-width:800px){.metrics-grid{grid-template-columns:repeat(2,1fr);}}
.metric-card{background:#fff;border-radius:16px;padding:18px;box-shadow:0 3px 14px rgba(61,40,23,.07);animation:bounceIn .45s ease-out both;position:relative;overflow:hidden;}
.mc-icon{font-size:28px;margin-bottom:8px;}
.mc-val{font-family:'Cormorant Garamond',serif;font-size:32px;font-weight:700;color:var(--choco);line-height:1;}
.mc-val.shine{background:linear-gradient(90deg,var(--honey),var(--amber));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:shimmer 3s linear infinite;background-size:200% auto;}
.mc-label{font-size:12px;color:var(--steel);font-weight:700;margin-top:4px;}
.mc-delta{display:flex;align-items:center;gap:4px;margin-top:8px;font-size:11px;font-weight:800;}
.delta-up{color:var(--mint);}
.delta-down{color:var(--jam);}
.mc-accent{position:absolute;top:0;right:0;width:4px;height:100%;border-radius:0 16px 16px 0;}

/* PANELS */
.two-col{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px;}
@media(max-width:700px){.two-col{grid-template-columns:1fr;}}
.panel{background:#fff;border-radius:16px;padding:18px;box-shadow:0 3px 14px rgba(61,40,23,.07);}
.panel-title{font-family:'Cormorant Garamond',serif;font-size:17px;font-weight:700;color:var(--choco);margin-bottom:14px;display:flex;align-items:center;justify-content:space-between;}
.panel-link{font-size:11px;color:var(--honey);font-weight:800;background:none;border:none;cursor:pointer;}

/* ORDERS */
.filter-row{display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap;}
.filter-pill{padding:6px 14px;border-radius:18px;border:1.5px solid rgba(61,40,23,.14);background:#fff;color:var(--steel);font-family:'Nunito',sans-serif;font-size:12px;font-weight:700;cursor:pointer;transition:all .2s;}
.filter-pill.on{background:var(--honey);border-color:var(--honey);color:#fff;}
.search-wrap{display:flex;align-items:center;gap:8px;background:#fff;border-radius:22px;border:1.5px solid rgba(255,184,0,.22);padding:8px 14px;width:220px;margin-left:auto;}
.search-wrap input{border:none;outline:none;font-family:'Nunito',sans-serif;font-size:13px;color:var(--choco);width:100%;background:transparent;}
.search-wrap input::placeholder{color:rgba(61,40,23,.35);}
.orders-table{width:100%;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 3px 14px rgba(61,40,23,.07);}
.ot-head{display:grid;grid-template-columns:90px 80px 1fr 80px 90px 100px;gap:12px;padding:11px 16px;background:var(--kraft);font-size:10px;font-weight:900;color:var(--steel);text-transform:uppercase;letter-spacing:.5px;}
.ot-row{display:grid;grid-template-columns:90px 80px 1fr 80px 90px 100px;gap:12px;padding:12px 16px;border-bottom:1px solid rgba(0,0,0,.05);align-items:center;transition:background .15s;cursor:pointer;animation:fadeIn .3s ease-out both;}
.ot-row:hover{background:rgba(255,184,0,.04);}
.ot-row:last-child{border:none;}
.ot-id{font-family:'Roboto Mono',monospace;font-size:12px;font-weight:600;color:var(--choco);}
.ot-table{font-size:13px;font-weight:700;color:var(--choco);}
.ot-items{font-size:12px;color:var(--steel);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.ot-amt{font-size:13px;font-weight:800;color:var(--choco);}
.ot-status{font-size:10px;font-weight:900;padding:3px 9px;border-radius:7px;display:inline-flex;align-items:center;gap:4px;}
.ot-actions{display:flex;gap:6px;}
.ot-act-btn{padding:4px 10px;border-radius:8px;border:1px solid rgba(61,40,23,.14);background:transparent;font-family:'Nunito',sans-serif;font-size:11px;font-weight:700;color:var(--choco);cursor:pointer;transition:all .15s;}
.ot-act-btn:hover{background:var(--honey);border-color:var(--honey);color:#fff;}
.ot-act-btn.danger{border-color:rgba(196,30,58,.3);color:var(--jam);}
.ot-act-btn.danger:hover{background:var(--jam);border-color:var(--jam);color:#fff;}

/* MENU */
.menu-layout{display:grid;grid-template-columns:180px 1fr;gap:16px;}
.cat-sidebar{background:#fff;border-radius:14px;padding:14px;box-shadow:0 3px 14px rgba(61,40,23,.07);display:flex;flex-direction:column;gap:4px;}
.cat-side-title{font-size:10px;font-weight:900;color:var(--steel);text-transform:uppercase;letter-spacing:.6px;margin-bottom:8px;}
.cat-item{display:flex;align-items:center;gap:8px;padding:9px 11px;border-radius:10px;cursor:pointer;transition:background .18s;border:none;background:transparent;text-align:left;width:100%;font-family:'Nunito',sans-serif;}
.cat-item:hover{background:var(--kraft);}
.cat-item.on{background:rgba(255,184,0,.12);border:1px solid rgba(255,184,0,.25);}
.cat-item-icon{font-size:18px;}
.cat-item-name{font-size:13px;font-weight:700;color:var(--choco);}
.cat-item.on .cat-item-name{color:var(--honey);}
.cat-count{margin-left:auto;font-size:10px;color:var(--steel);font-weight:700;}
.menu-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:12px;}
.menu-card{background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 2px 10px rgba(61,40,23,.07);cursor:pointer;transition:all .2s;animation:bounceIn .4s ease-out both;}
.menu-card:hover{transform:translateY(-3px);box-shadow:0 6px 20px rgba(255,184,0,.15);}
.mc-img{height:90px;background:linear-gradient(135deg,var(--kraft),#FFE4B5);display:flex;align-items:center;justify-content:center;font-size:44px;position:relative;}
.mc-body{padding:10px 12px 12px;}
.mc-name{font-size:13px;font-weight:800;color:var(--choco);line-height:1.2;}
.mc-price{font-size:14px;font-weight:900;color:var(--honey);margin-top:3px;font-family:'Roboto Mono',monospace;}

/* STAFF */
.staff-table{background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 3px 14px rgba(61,40,23,.07);}
.st-head{display:grid;grid-template-columns:180px 90px 100px 1fr 80px 80px;gap:12px;padding:11px 16px;background:var(--kraft);font-size:10px;font-weight:900;color:var(--steel);text-transform:uppercase;letter-spacing:.5px;}
.st-row{display:grid;grid-template-columns:180px 90px 100px 1fr 80px 80px;gap:12px;padding:12px 16px;border-bottom:1px solid rgba(0,0,0,.05);align-items:center;animation:fadeIn .3s ease-out both;}
.st-row:last-child{border:none;}
.st-name-cell{display:flex;align-items:center;gap:9px;}
.st-av{width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:900;color:#fff;flex-shrink:0;}
.st-name{font-size:14px;font-weight:800;color:var(--choco);}
.role-badge{font-size:10px;font-weight:900;padding:3px 9px;border-radius:8px;display:inline-block;}
.rb-waiter{background:rgba(255,184,0,.12);border:1px solid rgba(255,184,0,.3);color:var(--honey);}
.rb-kitchen{background:rgba(61,40,23,.08);border:1px solid rgba(61,40,23,.18);color:var(--choco);}
.rb-manager{background:rgba(78,205,196,.12);border:1px solid rgba(78,205,196,.3);color:var(--mint);}
.st-status{display:flex;align-items:center;gap:5px;font-size:12px;font-weight:700;}
.st-dot{width:7px;height:7px;border-radius:50%;flex-shrink:0;}
.st-shift{font-size:12px;color:var(--steel);font-family:'Roboto Mono',monospace;}
.st-count{font-family:'Roboto Mono',monospace;font-size:14px;font-weight:700;color:var(--choco);}
.perf-bar{height:5px;background:#F0F0F0;border-radius:3px;overflow:hidden;flex:1;}
.perf-fill{height:100%;border-radius:3px;background:linear-gradient(90deg,var(--honey),var(--amber));}

/* SETTINGS */
.settings-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;}
@media(max-width:700px){.settings-grid{grid-template-columns:1fr;}}
.settings-card{background:#fff;border-radius:14px;padding:18px;box-shadow:0 3px 14px rgba(61,40,23,.07);}
.sc-title{font-family:'Cormorant Garamond',serif;font-size:17px;font-weight:700;color:var(--choco);margin-bottom:14px;display:flex;align-items:center;gap:8px;}
.qr-preview{width:120px;height:120px;background:var(--kraft);border-radius:12px;display:flex;align-items:center;justify-content:center;font-size:56px;border:2px solid rgba(255,184,0,.2);margin:0 auto 12px;}
.setting-row{display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid rgba(0,0,0,.05);}
.setting-row:last-child{border:none;}
.sr-label{font-size:13px;font-weight:700;color:var(--choco);}
.sr-sub{font-size:11px;color:var(--steel);}
.sr-val{font-size:12px;color:var(--steel);font-family:'Roboto Mono',monospace;text-align:right;}
.sr-badge{font-size:10px;font-weight:800;padding:3px 9px;border-radius:7px;}
.srb-on{background:#E5F9F7;color:var(--mint);}
.srb-off{background:#F0F0F0;color:var(--steel);}
.mpesa-card{background:linear-gradient(135deg,#00A650,#007A3D);border-radius:12px;padding:14px;color:#fff;margin-bottom:10px;}
.mc-title2{font-size:13px;font-weight:900;margin-bottom:4px;}
.mc-detail{font-size:11px;opacity:.75;}
.vat-row{display:flex;align-items:center;justify-content:space-between;background:var(--kraft);border-radius:10px;padding:11px 13px;margin-top:8px;}
`;

const CATS = [
  { id: "all", icon: "🍽️", name: "All Items" },
  { id: "cakes", icon: "🎂", name: "Cakes" },
  { id: "breads", icon: "🍞", name: "Breads" },
  { id: "pastries", icon: "🥐", name: "Pastries" },
  { id: "drinks", icon: "☕", name: "Drinks" },
];

const MENU_ITEMS = [
  { id: "m1", cat: "cakes", emoji: "🎂", name: "Black Forest Slice", price: 180, active: true, tags: ["gf"], station: "Pastry" },
  { id: "m2", cat: "cakes", emoji: "🍋", name: "Lemon Drizzle", price: 150, active: true, tags: ["veg"], station: "Pastry" },
  { id: "m3", cat: "cakes", emoji: "🍫", name: "Chocolate Fudge", price: 200, active: true, tags: [], station: "Pastry" },
  { id: "m4", cat: "cakes", emoji: "🥥", name: "Coconut Vegan", price: 170, active: true, tags: ["vegan", "gf"], station: "Pastry" },
  { id: "m5", cat: "breads", emoji: "🍞", name: "Sourdough Loaf", price: 280, active: true, tags: ["veg"], station: "Bakery" },
  { id: "m6", cat: "breads", emoji: "🫓", name: "Chapati (12 pcs)", price: 200, active: true, tags: ["vegan"], station: "Bakery" },
  { id: "m7", cat: "breads", emoji: "🍩", name: "Mandazi (6 pcs)", price: 150, active: false, tags: ["vegan"], station: "Bakery" },
  { id: "m8", cat: "pastries", emoji: "🥐", name: "Butter Croissant", price: 320, active: true, tags: [], station: "Pastry" },
  { id: "m9", cat: "pastries", emoji: "🌀", name: "Cinnamon Roll", price: 290, active: true, tags: ["veg"], station: "Pastry" },
  { id: "m10", cat: "drinks", emoji: "☕", name: "Hot Chocolate", price: 120, active: true, tags: ["veg"], station: "Drinks" },
  { id: "m11", cat: "drinks", emoji: "🍵", name: "Masala Chai", price: 120, active: true, tags: ["vegan", "gf"], station: "Drinks" },
];

const HOURLY = [14, 22, 38, 51, 67, 72, 80, 88, 76, 62, 49, 35];
const TOP_ITEMS = [
  { emoji: "🎂", name: "Black Forest Slice", count: 32, pct: 100 },
  { emoji: "🥐", name: "Butter Croissant", count: 28, pct: 88 },
  { emoji: "🍨", name: "Mango Soft Serve", count: 24, pct: 75 },
  { emoji: "☕", name: "Masala Chai", count: 21, pct: 66 },
  { emoji: "🍫", name: "Chocolate Fudge", count: 17, pct: 53 },
];

function statusPill(s: string) {
  const cls = s === "pending" ? "background:rgba(255,184,0,.12);color:var(--honey)" : s === "preparing" ? "background:#FFF4E5;color:var(--amber)" : s === "ready" ? "background:#E5F9F7;color:var(--mint)" : "background:#F0F0F0;color:var(--steel)";
  const label = s === "pending" ? "🆕 New" : s === "preparing" ? "⏳ Prep" : s === "ready" ? "🟢 Ready" : s === "served" ? "✅ Served" : "✔ Done";
  return <span className="ot-status" style={{ fontSize: 10, fontWeight: 900, padding: "3px 9px", borderRadius: 7, display: "inline-flex", alignItems: "center", gap: 4, ...Object.fromEntries(cls.split(";").filter(x=>x).map(x=>x.split(":").map(y=>y.trim())) as any) }}>{label}</span>;
}

/* ─── SCREENS ─────────────────────────────────────── */
function OverviewScreen({ dashboard, orders }: { dashboard: any; orders: any[] }) {
  const now = new Date().toLocaleTimeString("en-KE", { hour: "2-digit", minute: "2-digit" });

  const recent = (orders || []).slice(0, 4);
  return (
    <>
      <div className="sec-hdr">
        <div><div className="sec-title">Dashboard Overview</div><div className="sec-sub">Live snapshot of today's operations · {now}</div></div>
        <button className="ghost-btn">Export Report</button>
      </div>

      <div className="metrics-grid">
        {[
          { icon: "💰", val: `KES ${(dashboard?.todayRevenue || 0).toLocaleString()}`, label: "Today's Sales", accent: "#FFB800" },
          { icon: "📦", val: String(dashboard?.completedToday || 0), label: "Orders Completed", accent: "#4ECDC4" },
          { icon: "🧾", val: "KES 728", label: "Avg Order Value", accent: "#FF9500" },
          { icon: "👥", val: String(dashboard?.staffCount || 0), label: "Staff On Duty", accent: "#C41E3A" },
        ].map((m, i) => (
          <div key={i} className="metric-card" style={{ animationDelay: `${i * 0.07}s` }}>
            <div className="mc-accent" style={{ background: m.accent }} />
            <div className="mc-icon">{m.icon}</div>
            <div className={`mc-val${i === 0 ? " shine" : ""}`}>{m.val}</div>
            <div className="mc-label">{m.label}</div>
            <div className="mc-delta delta-up">↑ +{[12, 8, 5, 0][i]}%</div>
          </div>
        ))}
      </div>

      <div className="two-col">
        <div className="panel">
          <div className="panel-title">Live Orders <button className="panel-link">View All →</button></div>
          {recent.map((o: any, i: number) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 10px", borderRadius: 10, background: "var(--kraft)", marginBottom: 6 }}>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 800, color: "var(--choco)" }}>🪑 Order #{o.orderNumber || o.id?.slice(-3)}</div>
                <div style={{ fontSize: 10, color: "var(--steel)", fontFamily: "'Roboto Mono',monospace" }}>#{o.id}</div>
              </div>
              {statusPill(o.status)}
              <div style={{ fontSize: 10, color: "var(--steel)", fontFamily: "'Roboto Mono',monospace", flexShrink: 0 }}>KES {o.total}</div>
            </div>
          ))}
          {recent.length === 0 && <div style={{ textAlign: "center", padding: 20, color: "var(--steel)" }}>No orders yet</div>}
        </div>

        <div className="panel">
          <div className="panel-title">Recent Activity</div>
          {[
            { dot: "#4ECDC4", txt: <>Order <strong>#712</strong> marked <strong>Ready</strong> by Kitchen</>, time: "2m ago" },
            { dot: "#FFB800", txt: <>Njeri marked Order <strong>#711</strong> as <strong>Served</strong></>, time: "5m ago" },
            { dot: "#FF9500", txt: <>Chef Alex accepted Order <strong>#713</strong></>, time: "7m ago" },
            { dot: "#FFB800", txt: <>New order <strong>#714</strong> placed — KES 470</>, time: "9m ago" },
            { dot: "#4ECDC4", txt: <>Order <strong>#710</strong> served by Kevin</>, time: "12m ago" },
          ].map((a, i) => (
            <div key={i} style={{ display: "flex", gap: 10, padding: "8px 0", borderBottom: "1px solid rgba(0,0,0,.05)", animation: `fadeIn .3s ${i * 0.05}s ease-out both` }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", flexShrink: 0, marginTop: 5, background: a.dot }} />
              <div style={{ fontSize: 12.5, color: "var(--choco)", lineHeight: 1.45, flex: 1 }}>{a.txt}</div>
              <div style={{ fontSize: 10, color: "var(--steel)", fontFamily: "'Roboto Mono',monospace", flexShrink: 0 }}>{a.time}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="panel">
        <div className="panel-title">Kitchen Performance Today</div>
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          {[["⏱️", "Avg Prep Time", "6.2 min", "var(--mint)"], ["📊", "On-Time Rate", "94%", "var(--mint)"], ["🔴", "Stale Orders", "2", "var(--jam)"], ["👨‍🍳", "Active Queue", "3 orders", "var(--honey)"]].map(([ic, lbl, val, col], i) => (
            <div key={i} style={{ background: "var(--kraft)", borderRadius: 10, padding: "12px 16px", flex: "1 1 130px" }}>
              <div style={{ fontSize: 22, marginBottom: 4 }}>{ic as string}</div>
              <div style={{ fontSize: 20, fontWeight: 800, color: col as string, fontFamily: "'Roboto Mono',monospace" }}>{val as string}</div>
              <div style={{ fontSize: 11, color: "var(--steel)", fontWeight: 700, marginTop: 2 }}>{lbl as string}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function OrdersScreen({ orders }: { orders: any[] }) {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const FILTERS = ["all", "pending", "preparing", "ready", "served", "completed"];
  const visible = (orders || []).filter((o: any) => {
    const ms = filter === "all" || o.status === filter;
    const ss = !search || o.id?.toLowerCase().includes(search.toLowerCase()) || o.orderNumber?.toLowerCase().includes(search.toLowerCase());
    return ms && ss;
  });

  return (
    <>
      <div className="sec-hdr">
        <div><div className="sec-title">Orders Management</div><div className="sec-sub">{(orders || []).length} total orders today</div></div>
      </div>
      <div className="filter-row">
        {FILTERS.map(f => (
          <button key={f} className={`filter-pill${filter === f ? " on" : ""}`} onClick={() => setFilter(f)}>
            {f.charAt(0).toUpperCase() + f.slice(1)} {f !== "all" ? `(${(orders || []).filter((o: any) => o.status === f).length})` : ""}
          </button>
        ))}
        <div className="search-wrap">
          <span>🔍</span>
          <input placeholder="Search orders..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>
      <div className="orders-table">
        <div className="ot-head"><span>Order #</span><span>Table</span><span>Items</span><span>Total</span><span>Status</span><span>Actions</span></div>
        {visible.map((o: any, i: number) => (
          <div key={o.id} className="ot-row" style={{ animationDelay: `${i * 0.04}s` }}>
            <span className="ot-id">#{o.orderNumber || o.id?.slice(-3)}</span>
            <span className="ot-table">🪑 {o.tableId?.replace("tbl-", "Table ")}</span>
            <span className="ot-items">{(o.items || []).length} items</span>
            <span className="ot-amt">KES {o.total}</span>
            {statusPill(o.status)}
            <div className="ot-actions"><button className="ot-act-btn">Edit</button><button className="ot-act-btn danger">Refund</button></div>
          </div>
        ))}
        {visible.length === 0 && <div style={{ padding: 40, textAlign: "center", color: "var(--steel)" }}>No orders found</div>}
      </div>
    </>
  );
}

function MenuScreen() {
  const [cat, setCat] = useState("all");
  const visible = cat === "all" ? MENU_ITEMS : MENU_ITEMS.filter(m => m.cat === cat);
  return (
    <>
      <div className="sec-hdr"><div><div className="sec-title">Menu Management</div><div className="sec-sub">{MENU_ITEMS.length} items</div></div><button className="cta-btn">+ Add Item</button></div>
      <div className="menu-layout">
        <div className="cat-sidebar">
          <div className="cat-side-title">Categories</div>
          {CATS.map(c => (
            <button key={c.id} className={`cat-item${cat === c.id ? " on" : ""}`} onClick={() => setCat(c.id)}>
              <span className="cat-item-icon">{c.icon}</span><span className="cat-item-name">{c.name}</span>
              <span className="cat-count">{c.id === "all" ? MENU_ITEMS.length : MENU_ITEMS.filter(m => m.cat === c.id).length}</span>
            </button>
          ))}
        </div>
        <div className="menu-grid">
          {visible.map((m, i) => (
            <div key={m.id} className="menu-card" style={{ animationDelay: `${i * 0.05}s`, opacity: m.active ? 1 : 0.55 }}>
              <div className="mc-img">{m.emoji}</div>
              <div className="mc-body">
                <div className="mc-name">{m.name}</div>
                <div className="mc-price">KES {m.price}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function StaffScreen({ staffList }: { staffList: any[] }) {
  return (
    <>
      <div className="sec-hdr"><div><div className="sec-title">Staff Management</div><div className="sec-sub">{(staffList || []).length} staff members · {(staffList || []).filter((s: any) => s.isActive).length} active</div></div><button className="cta-btn">+ Add Staff</button></div>
      <div className="staff-table">
        <div className="st-head"><span>Name</span><span>Role</span><span>Status</span><span>Shift</span><span>Orders</span><span>Performance</span></div>
        {(staffList || []).map((s: any, i: number) => (
          <div key={s.id} className="st-row" style={{ animationDelay: `${i * 0.06}s` }}>
            <div className="st-name-cell">
              <div className="st-av" style={{ background: s.avatarColor || "#FFB800" }}>{s.avatarInitial || "?"}</div>
              <span className="st-name">{s.fullName}</span>
            </div>
            <span className={`role-badge ${s.role === "waiter" ? "rb-waiter" : s.role === "kitchen" ? "rb-kitchen" : "rb-manager"}`}>
              {s.role === "waiter" ? "🧑‍🍳 Waiter" : s.role === "kitchen" ? "👨‍🍳 Kitchen" : "🌟 Manager"}
            </span>
            <div className="st-status"><div className="st-dot" style={{ background: s.isActive ? "#4CAF50" : "#ccc" }} />
              <span style={{ color: s.isActive ? "var(--choco)" : "var(--steel)" }}>{s.isActive ? "Active" : "Inactive"}</span>
            </div>
            <span className="st-shift">{s.defaultShiftStart?.slice(0, 5)}-{s.defaultShiftEnd?.slice(0, 5)}</span>
            <span className="st-count">{s.ordersServed || 0}</span>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div className="perf-bar"><div className="perf-fill" style={{ width: `${s.perf || 88}%` }} /></div>
              <span style={{ fontSize: 11, fontWeight: 800, color: "var(--steel)", width: 32 }}>{s.perf || 88}%</span>
            </div>
          </div>
        ))}
        {(!staffList || staffList.length === 0) && <div style={{ padding: 40, textAlign: "center", color: "var(--steel)" }}>No staff found</div>}
      </div>
    </>
  );
}

function ReportsScreen() {
  return (
    <>
      <div className="sec-hdr"><div><div className="sec-title">Reports & Analytics</div><div className="sec-sub">Monday, April 20, 2026</div></div><button className="ghost-btn">📥 Export CSV</button></div>
      <div className="two-col">
        <div className="panel">
          <div className="panel-title">Peak Hours Heatmap</div>
          <div style={{ display: "flex", gap: 4, flexWrap: "nowrap", overflowX: "auto" }}>
            {HOURLY.map((v, i) => {
              const intensity = v / 100;
              const bg = `rgba(255,184,0,${0.1 + intensity * 0.9})`;
              return (
                <div key={i} style={{ flex: "1 1 60px", minWidth: 50, background: bg, borderRadius: 8, padding: "10px 4px", textAlign: "center", animation: `heatIn .4s ${i * 0.04}s ease-out both`, opacity: 0 }}>
                  <div style={{ fontSize: 13, fontWeight: 900, color: intensity > 0.5 ? "#fff" : "var(--choco)" }}>{v}%</div>
                  <div style={{ fontSize: 9, color: intensity > 0.5 ? "rgba(255,255,255,.8)" : "var(--steel)", fontWeight: 700 }}>{String(i + 8).padStart(2, "0")}:00</div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="panel">
          <div className="panel-title">Top Selling Items</div>
          {TOP_ITEMS.map((t, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 0", borderBottom: "1px solid rgba(0,0,0,.05)", animation: `fadeIn .3s ${i * 0.07}s ease-out both` }}>
              <span style={{ fontSize: 11, fontWeight: 900, color: "var(--steel)", width: 16 }}>#{i + 1}</span>
              <span style={{ fontSize: 20 }}>{t.emoji}</span>
              <span style={{ fontSize: 13, fontWeight: 700, color: "var(--choco)", flex: 1 }}>{t.name}</span>
              <div style={{ width: 80, height: 6, background: "#F0F0F0", borderRadius: 3, overflow: "hidden" }}>
                <div style={{ height: "100%", borderRadius: 3, background: "var(--honey)", width: `${t.pct}%`, animation: `barGrow .6s ease-out both` }} />
              </div>
              <span style={{ fontSize: 12, fontWeight: 800, color: "var(--steel)", fontFamily: "'Roboto Mono',monospace" }}>{t.count}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function SettingsScreen() {
  return (
    <>
      <div className="sec-hdr"><div><div className="sec-title">Settings</div><div className="sec-sub">System configuration</div></div></div>
      <div className="settings-grid">
        <div className="settings-card">
          <div className="sc-title">📱 QR Generator</div>
          <div className="qr-preview">🍯</div>
          <button className="cta-btn" style={{ width: "100%", padding: "11px" }}>Download QR</button>
        </div>
        <div className="settings-card">
          <div className="sc-title">💚 M-Pesa</div>
          <div className="mpesa-card"><div className="mc-title2">Safaricom Daraja API</div><div className="mc-detail">STK Push · B2C Payout · Status ✓</div></div>
          <div className="setting-row"><div><div className="sr-label">STK Push</div></div><span className="sr-badge srb-on">Active</span></div>
          <div className="setting-row"><div><div className="sr-label">B2C Payout</div></div><span className="sr-badge srb-on">Active</span></div>
        </div>
        <div className="settings-card">
          <div className="sc-title">🧾 Tax & KRA</div>
          <div className="setting-row"><div><div className="sr-label">VAT Rate</div></div><span style={{ fontWeight: 800, color: "var(--honey)" }}>16%</span></div>
          <div className="setting-row"><div><div className="sr-label">KRA eTIMS</div></div><span className="sr-badge srb-on">Connected</span></div>
          <div className="vat-row"><span style={{ fontSize: 12, fontWeight: 700 }}>Today's VAT</span><span style={{ fontSize: 16, fontWeight: 900, color: "var(--honey)" }}>KES 4,740</span></div>
        </div>
        <div className="settings-card">
          <div className="sc-title">⚙️ System</div>
          {[["Supabase Realtime", "Live sync", "Active"], ["Offline Queue", "IndexedDB fallback", "Active"], ["Push Notifications", "Alerts", "Active"], ["Kitchen Sound", "Chimes", "On"]].map(([l, s, v], i) => (
            <div key={i} className="setting-row">
              <div><div className="sr-label">{l as string}</div><div className="sr-sub">{s as string}</div></div>
              <span className={`sr-badge ${v === "Active" || v === "On" ? "srb-on" : "srb-off"}`}>{v as string}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

/* ─── ROOT ────────────────────────────────────────── */
const NAV = [
  { id: "overview", icon: "📊", label: "Overview", badge: null, section: "Main" },
  { id: "orders", icon: "📦", label: "Orders", badge: null, section: "Main" },
  { id: "menu", icon: "🍽️", label: "Menu", badge: null, section: "Main" },
  { id: "staff", icon: "👥", label: "Staff", badge: null, section: "Operations" },
  { id: "reports", icon: "📈", label: "Reports", badge: null, section: "Operations" },
  { id: "settings", icon: "⚙️", label: "Settings", badge: null, section: "System" },
];

export default function ManagerApp() {
  const [screen, setScreen] = useState("overview");
  const navigate = useNavigate();

  const { data: dashboard } = trpc.manager.dashboard.useQuery({} as any);
  const { data: allStaff } = trpc.manager.allStaff.useQuery({} as any);
  const { data: recentOrders } = trpc.manager.recentOrders.useQuery({} as any);

  const now = new Date().toLocaleTimeString("en-KE", { hour: "2-digit", minute: "2-digit" });
  const date = new Date().toLocaleDateString("en-KE", { weekday: "short", month: "short", day: "numeric" });

  const SCREEN_MAP: Record<string, React.ReactElement> = {
    overview: <OverviewScreen dashboard={dashboard} orders={recentOrders || []} />,
    orders: <OrdersScreen orders={recentOrders || []} />,
    menu: <MenuScreen />,
    staff: <StaffScreen staffList={allStaff || []} />,
    reports: <ReportsScreen />,
    settings: <SettingsScreen />,
  };

  const sections = [...new Set(NAV.map(n => n.section))];

  return (
    <>
      <style>{S}</style>
      <div className="app">
        <div className="hexbg" />
        <div className="layout">
          <div className="sidebar">
            <div className="sb-brand">
              <div className="sb-logo">🍯</div>
              <div className="sb-title">The Hive</div>
              <div className="sb-sub">Manager Dashboard</div>
            </div>
            <div className="sb-nav">
              {sections.map(sec => (
                <div key={sec}>
                  <div className="sb-section">{sec}</div>
                  {NAV.filter(n => n.section === sec).map(n => (
                    <button key={n.id} className={`nav-btn${screen === n.id ? " on" : ""}`} onClick={() => setScreen(n.id)}>
                      <span className="nav-icon">{n.icon}</span>
                      <span className="nav-label">{n.label}</span>
                      {n.badge && <span className="nav-badge">{n.badge}</span>}
                    </button>
                  ))}
                </div>
              ))}
            </div>
            <div className="sb-footer">
              <div className="sf-waiter">
                <div className="sf-av">G</div>
                <div><div className="sf-name">Mama Grace</div><div className="sf-role">🌟 Manager</div></div>
              </div>
            </div>
          </div>

          <div className="main">
            <div className="top-bar">
              <div className="tb-title">{NAV.find(n => n.id === screen)?.label}</div>
              <div className="tb-spacer" />
              <div className="tb-live"><div className="live-dot" /><span style={{ fontSize: 11, fontWeight: 700, color: "var(--mint)" }}>Live</span></div>
              <span className="tb-date">{date} · {now}</span>
              <button className="tb-btn" onClick={() => navigate("/waiter")}>📋</button>
              <button className="tb-btn" onClick={() => navigate("/kds")}>👨‍🍳</button>
              <button className="tb-btn">🔔<div className="tb-badge">2</div></button>
            </div>
            <div className="content" key={screen}>{SCREEN_MAP[screen]}</div>
          </div>
        </div>
      </div>
    </>
  );
}
