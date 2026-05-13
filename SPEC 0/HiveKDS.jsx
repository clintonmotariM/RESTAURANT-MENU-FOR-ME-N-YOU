
import { useState, useEffect, useRef, useCallback } from "react";

/* ─── STYLES ─────────────────────────────────────────── */
const S = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,700;1,400&family=Nunito:wght@400;600;700;800;900&family=Roboto+Mono:wght@400;600;700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --honey:#FFB800;--amber:#FF9500;--mint:#4ECDC4;--jam:#C41E3A;
  --cream:#FFF9F0;--kraft:#F5F0E8;--choco:#3D2817;--steel:#6B6B6B;
  --spring:cubic-bezier(.175,.885,.32,1.275);--momentum:cubic-bezier(.23,1,.32,1);
}

@keyframes pulseGold{0%,100%{box-shadow:0 0 0 0 rgba(255,184,0,0),0 2px 12px rgba(61,40,23,.1)}50%{box-shadow:0 0 24px rgba(255,184,0,.55),0 2px 12px rgba(61,40,23,.1)}}
@keyframes pulseJam{0%,100%{box-shadow:0 0 0 0 rgba(196,30,58,0)}50%{box-shadow:0 0 18px rgba(196,30,58,.5)}}
@keyframes pulseAmber{0%,100%{box-shadow:0 0 0 0 rgba(255,149,0,0)}50%{box-shadow:0 0 18px rgba(255,149,0,.45)}}
@keyframes bounceIn{0%{opacity:0;transform:translateY(18px)scale(.96)}60%{opacity:1;transform:translateY(-4px)scale(1.01)}100%{opacity:1;transform:translateY(0)scale(1)}}
@keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
@keyframes slideDown{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}
@keyframes logoPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}
@keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
@keyframes tickIn{from{transform:scale(1.4);opacity:0}to{transform:scale(1);opacity:1}}
@keyframes strikeFade{from{opacity:1}to{opacity:.45;text-decoration:line-through}}
@keyframes readyFlash{0%,100%{background:var(--kraft)}50%{background:rgba(78,205,196,.12)}}
@keyframes confettiUp{0%{transform:translateY(0)rotate(0deg)scale(1);opacity:1}100%{transform:translateY(-80px)rotate(540deg)scale(0);opacity:0}}
@keyframes rippleOut{0%{transform:scale(0);opacity:.5}100%{transform:scale(6);opacity:0}}

html,body{height:100%;overflow:hidden;background:#2a1a0e;font-family:'Nunito',sans-serif;}

.app{
  height:100vh;overflow:hidden;background:var(--cream);
  display:flex;flex-direction:column;position:relative;
  max-width:900px;margin:0 auto;box-shadow:0 0 80px rgba(0,0,0,.5);
}

/* HEX BG */
.hexbg{position:absolute;inset:0;pointer-events:none;z-0;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='54' height='46'%3E%3Cpath d='M27 2L52 15L52 31L27 44L2 31L2 15Z' fill='none' stroke='%23FFB800' stroke-width='.55' opacity='.06' transform='rotate(15,27,23)'/%3E%3C/svg%3E");
  background-size:54px 46px;}

/* ══ HEADER ══ */
.kds-header{
  background:var(--choco);
  padding:0 20px;
  flex-shrink:0;
  position:relative;z-index:40;
}
.kh-main{display:flex;align-items:center;gap:14px;padding:12px 0 10px;}
.kh-logo{font-size:28px;animation:logoPulse 2.5s ease-in-out infinite;}
.kh-brand{font-family:'Cormorant Garamond',serif;font-size:22px;font-weight:700;color:#fff;}
.kh-brand span{color:var(--honey);}
.kh-spacer{flex:1;}
.chef-badge{display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.08);
  border-radius:20px;padding:6px 12px;}
.chef-avatar{width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,var(--honey),var(--amber));
  display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:900;color:#fff;}
.chef-name{font-size:13px;font-weight:800;color:#fff;}
.chef-status{font-size:10px;color:rgba(255,255,255,.5);display:flex;align-items:center;gap:4px;}
.chef-dot{width:6px;height:6px;border-radius:50%;background:#4CAF50;}
.live-badge{background:var(--jam);color:#fff;font-size:10px;font-weight:900;padding:4px 10px;border-radius:10px;letter-spacing:.5px;}

/* PACE BAR */
.pace-bar{
  display:flex;align-items:center;gap:0;
  background:rgba(255,255,255,.06);
  border-top:1px solid rgba(255,255,255,.07);
  padding:8px 0;overflow-x:auto;scrollbar-width:none;
}
.pace-bar::-webkit-scrollbar{display:none}
.pace-stat{display:flex;align-items:center;gap:8px;padding:0 18px;border-right:1px solid rgba(255,255,255,.1);flex-shrink:0;}
.pace-stat:last-child{border-right:none;}
.ps-label{font-size:10px;color:rgba(255,255,255,.45);font-weight:700;letter-spacing:.5px;text-transform:uppercase;}
.ps-val{font-family:'Roboto Mono',monospace;font-size:15px;font-weight:700;}
.ps-val.good{color:var(--mint);}
.ps-val.warn{color:var(--amber);}
.ps-val.bad{color:var(--jam);}
.ps-val.honey{color:var(--honey);}

/* ══ TABS ══ */
.tabs-wrap{
  background:var(--choco);
  padding:0 20px 14px;
  flex-shrink:0;
}
.tabs{display:flex;background:rgba(255,255,255,.08);border-radius:14px;padding:4px;gap:3px;}
.tab-btn{flex:1;height:40px;border-radius:10px;border:none;cursor:pointer;
  font-family:'Nunito',sans-serif;font-size:12px;font-weight:800;color:rgba(255,255,255,.5);
  background:transparent;transition:all .22s;display:flex;align-items:center;justify-content:center;gap:5px;}
.tab-btn.on{background:#fff;color:var(--choco);}
.tab-btn.on .tab-count{background:var(--honey);color:#fff;}
.tab-count{font-size:10px;font-weight:900;padding:2px 7px;border-radius:8px;background:rgba(255,255,255,.15);color:rgba(255,255,255,.7);}
.tab-count.urgent{background:var(--jam)!important;color:#fff!important;animation:pulseJam .8s ease-in-out infinite;}

/* ══ STATION SELECTOR ══ */
.station-bar{display:flex;align-items:center;gap:8px;padding:12px 20px 0;flex-shrink:0;}
.station-label{font-size:10px;font-weight:800;color:var(--steel);text-transform:uppercase;letter-spacing:.5px;}
.stn-btn{padding:6px 14px;border-radius:18px;border:1.5px solid rgba(61,40,23,.18);background:#fff;
  color:var(--steel);font-family:'Nunito',sans-serif;font-size:12px;font-weight:700;cursor:pointer;transition:all .2s;}
.stn-btn.on{background:var(--honey);border-color:var(--honey);color:#fff;}

/* ══ ORDERS SCROLL ══ */
.orders-scroll{flex:1;overflow-y:auto;padding:14px 20px 24px;scrollbar-width:thin;scrollbar-color:rgba(255,184,0,.3) transparent;}
.orders-scroll::-webkit-scrollbar{width:4px}
.orders-scroll::-webkit-scrollbar-thumb{background:rgba(255,184,0,.3);border-radius:2px}

/* ══ ORDER CARD ══ */
.kcard{
  border-radius:18px;border:2px solid rgba(61,40,23,.1);background:var(--kraft);
  margin-bottom:14px;overflow:hidden;cursor:pointer;
  box-shadow:0 3px 14px rgba(61,40,23,.08);
  transition:border-color .3s,box-shadow .3s;
  animation:bounceIn .4s ease-out both;
}
.kcard.new-card{border-color:rgba(255,184,0,.3);}
.kcard.preparing{border-color:var(--honey);animation:pulseGold 2.2s ease-in-out infinite;}
.kcard.ready-card{border-color:var(--mint);animation:readyFlash 2s ease-in-out infinite;}
.kcard.stale{border-color:var(--jam)!important;animation:pulseJam 1.6s ease-in-out infinite!important;}
.kcard.at-risk{border-color:var(--amber);animation:pulseAmber 1.8s ease-in-out infinite;}

/* CARD HEADER */
.kc-head{display:flex;align-items:flex-start;justify-content:space-between;padding:14px 16px 8px;}
.kc-table{font-size:16px;font-weight:800;color:var(--choco);}
.kc-meta{display:flex;align-items:center;gap:8px;margin-top:3px;}
.kc-id{font-family:'Roboto Mono',monospace;font-size:12px;color:var(--steel);font-weight:600;}
.kc-timer{font-family:'Roboto Mono',monospace;font-size:12px;font-weight:700;padding:2px 8px;border-radius:6px;}
.timer-green{background:#E5F9F7;color:var(--mint);}
.timer-amber{background:#FFF4E5;color:var(--amber);}
.timer-red{background:#FFE5E5;color:var(--jam);}

/* ETA */
.kc-eta-row{display:flex;align-items:center;justify-content:space-between;padding:0 16px 8px;}
.eta-badge{font-size:11px;font-weight:800;padding:3px 10px;border-radius:8px;display:flex;align-items:center;gap:4px;}
.eta-good{background:#E5F9F7;color:var(--mint);}
.eta-warn{background:#FFF4E5;color:var(--amber);}
.eta-bad{background:#FFE5E5;color:var(--jam);}
.kc-order-age{font-size:11px;color:var(--steel);font-family:'Roboto Mono',monospace;}

/* PROGRESS */
.kc-progress{height:5px;background:rgba(61,40,23,.1);margin:0 16px 10px;border-radius:3px;overflow:hidden;}
.kc-prog-fill{height:100%;border-radius:3px;transition:width .8s ease;}

/* COLLAPSED ITEMS */
.kc-items-preview{padding:0 16px 10px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;}
.kc-item-chip{font-size:12px;background:rgba(255,255,255,.7);padding:3px 9px;border-radius:8px;color:var(--choco);font-weight:600;}
.kc-more{font-size:11px;color:var(--steel);font-weight:700;}

/* FOOTER */
.kc-foot{padding:8px 16px 12px;display:flex;align-items:center;justify-content:space-between;border-top:1px solid rgba(61,40,23,.08);}
.kc-total{font-size:13px;font-weight:800;color:var(--steel);}
.kc-expand-hint{font-size:11px;color:var(--honey);font-weight:800;}

/* ══ EXPANDED CARD ══ */
.kc-body{padding:0 16px 14px;animation:fadeIn .28s ease-out;border-top:1px solid rgba(61,40,23,.08);}

.prep-live-row{display:flex;align-items:center;justify-content:space-between;padding:10px 0 8px;}
.prep-live-label{font-size:11px;font-weight:900;letter-spacing:.5px;text-transform:uppercase;color:var(--steel);}
.prep-live-timer{font-family:'Roboto Mono',monospace;font-size:20px;font-weight:700;display:flex;align-items:center;gap:6px;}

.item-section-label{font-size:10px;font-weight:900;color:var(--steel);letter-spacing:.6px;text-transform:uppercase;margin:8px 0 6px;}
.kc-item-row{display:flex;align-items:flex-start;justify-content:space-between;padding:8px 12px;
  border-radius:10px;margin-bottom:5px;background:rgba(255,255,255,.6);
  cursor:pointer;transition:background .2s;}
.kc-item-row:hover{background:rgba(255,255,255,.9);}
.kc-item-row.done{opacity:.55;cursor:default;}
.ki-left{display:flex;gap:8px;flex:1;}
.ki-check{width:20px;height:20px;border-radius:50%;border:2px solid rgba(61,40,23,.2);
  display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px;transition:all .2s;}
.ki-check.checked{background:var(--mint);border-color:var(--mint);animation:tickIn .25s var(--spring);}
.ki-name{font-size:14px;font-weight:700;color:var(--choco);}
.ki-mod{font-size:11px;color:var(--steel);margin-top:2px;}
.ki-hot{font-size:9px;font-weight:800;color:var(--jam);background:#FFE5E5;padding:2px 6px;border-radius:5px;margin-top:2px;display:inline-block;}
.ki-est{font-size:10px;font-weight:700;padding:2px 8px;border-radius:6px;white-space:nowrap;flex-shrink:0;align-self:flex-start;margin-top:1px;}

.ki-row-right{display:flex;flex-direction:column;align-items:flex-end;gap:4px;}
.ki-status-chip{font-size:9.5px;font-weight:800;padding:2px 8px;border-radius:6px;}
.ki-ontime{background:#E5F9F7;color:var(--mint);}
.ki-atrisk{background:#FFF4E5;color:var(--amber);}
.ki-overdue{background:#FFE5E5;color:var(--jam);}
.ki-done-chip{background:#E5F9F7;color:var(--mint);font-size:9px;font-weight:900;padding:2px 8px;border-radius:6px;}

.kc-note{background:#FFF9E6;border-radius:8px;padding:8px 12px;margin:8px 0;
  font-size:12.5px;font-style:italic;color:var(--choco);opacity:.8;border-left:3px solid var(--honey);}

/* ACTION BUTTONS */
.kc-actions{display:flex;gap:8px;margin-top:12px;}
.accept-btn{flex:1;height:52px;border-radius:26px;border:none;
  background:linear-gradient(135deg,var(--honey),#FF6B35);color:#fff;
  font-family:'Nunito',sans-serif;font-size:15px;font-weight:900;
  cursor:pointer;transition:transform .15s;display:flex;align-items:center;justify-content:center;gap:8px;
  box-shadow:0 4px 18px rgba(255,184,0,.3);}
.accept-btn:active{transform:scale(.97);}
.ready-btn{flex:1;height:52px;border-radius:26px;border:none;
  background:linear-gradient(135deg,var(--mint),#36B2AA);color:#fff;
  font-family:'Nunito',sans-serif;font-size:15px;font-weight:900;
  cursor:pointer;transition:transform .15s;display:flex;align-items:center;justify-content:center;gap:8px;
  box-shadow:0 4px 18px rgba(78,205,196,.3);}
.ready-btn:active{transform:scale(.97);}
.bump-btn{height:52px;width:52px;border-radius:26px;border:1.5px solid rgba(61,40,23,.2);background:#fff;
  font-size:20px;cursor:pointer;transition:all .2s;flex-shrink:0;}
.bump-btn:hover{border-color:var(--honey);background:rgba(255,184,0,.06);}

/* CONFETTI */
.conf-wrap{position:absolute;inset:0;pointer-events:none;overflow:visible;}
.ccp{position:absolute;border-radius:2px;bottom:50%;animation:confettiUp .7s ease-out forwards;}

/* ══ EMPTY STATE ══ */
.empty-kds{text-align:center;padding:60px 20px;}
.empty-kds-icon{font-size:64px;display:block;margin-bottom:14px;}
.empty-kds-txt{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:22px;color:var(--choco);opacity:.6;}
.empty-kds-sub{font-size:13px;color:var(--steel);margin-top:6px;}

/* ══ COMPLETED CARD ══ */
.kcard.completed-card{border-color:rgba(78,205,196,.2);opacity:.7;}

/* RIPPLE */
.rhost{position:absolute;inset:0;overflow:hidden;pointer-events:none;border-radius:inherit;z-index:3;}
.rip{position:absolute;width:40px;height:40px;margin:-20px;border-radius:50%;background:rgba(255,184,0,.25);animation:rippleOut .6s linear;}
`;

/* ─── DATA ──────────────────────────────────────────── */
const EST_TIMES = {
  "Black Forest Slice": 8,
  "Lemon Drizzle Slice": 4,
  "Chocolate Fudge": 7,
  "Carrot Cake Slice": 5,
  "Butter Croissant": 6,
  "Pain au Chocolat": 6,
  "Cinnamon Roll": 5,
  "Sourdough Loaf": 12,
  "Chapati (12 pcs)": 8,
  "Mandazi (6 pcs)": 6,
  "Mango Soft Serve": 2,
  "Mango-Strawberry Soft Serve": 2,
  "Yogurt Parfait": 3,
  "Hot Chocolate": 3,
  "Masala Chai": 3,
};

const STATION_MAP = {
  "Black Forest Slice": "Pastry",
  "Lemon Drizzle Slice": "Pastry",
  "Chocolate Fudge": "Pastry",
  "Carrot Cake Slice": "Pastry",
  "Butter Croissant": "Pastry",
  "Pain au Chocolat": "Pastry",
  "Cinnamon Roll": "Pastry",
  "Sourdough Loaf": "Bakery",
  "Chapati (12 pcs)": "Bakery",
  "Mandazi (6 pcs)": "Bakery",
  "Mango Soft Serve": "Ice Cream",
  "Mango-Strawberry Soft Serve": "Ice Cream",
  "Yogurt Parfait": "Ice Cream",
  "Hot Chocolate": "Drinks",
  "Masala Chai": "Drinks",
};

const CC = ["#FFB800","#FF9500","#4ECDC4","#FF6B35","#FFB800","#C41E3A"];

function makeItems(raw) {
  return raw.map(r => ({
    ...r,
    estMins: EST_TIMES[r.name] || 4,
    station: STATION_MAP[r.name] || "Pastry",
    done: false,
    doneAt: null,
  }));
}

const INITIAL_ORDERS = [
  {
    id:"HV-712", table:"Table #7", loc:"Far Left Corner 🪑⬅️",
    status:"new", acceptedAt:null, createdAt: Date.now() - 2*60*1000,
    payment:"paid", total:570,
    note:"Extra napkins please",
    items: makeItems([
      {emoji:"🎂",name:"Black Forest Slice",qty:1,price:180,mods:["Cherry Compote"],hot:true},
      {emoji:"🥕",name:"Carrot Cake Slice",qty:1,price:200,mods:[]},
      {emoji:"🍨",name:"Mango-Strawberry Soft Serve",qty:1,price:120,mods:["Oreo Topping"]},
    ]),
  },
  {
    id:"HV-710", table:"Table #3", loc:"Window Nook 🪑🪟",
    status:"new", acceptedAt:null, createdAt: Date.now() - 4*60*1000,
    payment:"pending", total:390,
    note:"",
    items: makeItems([
      {emoji:"🍨",name:"Mango Soft Serve",qty:2,price:240,mods:["Sprinkles"]},
      {emoji:"🍋",name:"Lemon Drizzle Slice",qty:1,price:150,mods:[]},
    ]),
  },
  {
    id:"HV-713", table:"Table #2", loc:"Centre Floor 🪑⬆️",
    status:"preparing", acceptedAt: Date.now() - 3*60*1000, createdAt: Date.now() - 5*60*1000,
    payment:"paid", total:840,
    note:"No nuts for one guest",
    items: makeItems([
      {emoji:"🥐",name:"Butter Croissant",qty:2,price:640,mods:["Almond Filled"]},
      {emoji:"🍵",name:"Masala Chai",qty:2,price:200,mods:[]},
    ]),
  },
  {
    id:"HV-711", table:"Table #12", loc:"Counter 🪑🧾",
    status:"ready", acceptedAt: Date.now() - 9*60*1000, createdAt: Date.now() - 13*60*1000,
    payment:"paid", total:280,
    note:"",
    items: makeItems([
      {emoji:"🥛",name:"Yogurt Parfait",qty:1,price:160,mods:[]},
      {emoji:"☕",name:"Hot Chocolate",qty:1,price:120,mods:["Extra Marshmallows"]},
    ]),
  },
  {
    id:"HV-709", table:"Table #5", loc:"Patio 🪑🌿",
    status:"completed", acceptedAt: null, createdAt: Date.now() - 28*60*1000,
    payment:"paid", total:500,
    note:"",
    items: makeItems([
      {emoji:"🍫",name:"Chocolate Fudge",qty:1,price:500,mods:[]},
    ]),
  },
];

/* ─── HELPERS ───────────────────────────────────────── */
function fmtMs(ms) {
  const s = Math.floor(ms / 1000);
  const m = Math.floor(s / 60);
  const sec = s % 60;
  if (m === 0) return `${sec}s`;
  return `${m}m ${sec.toString().padStart(2,"0")}s`;
}
function fmtMins(ms) {
  const m = Math.floor(ms / 60000);
  if (m < 1) return "< 1 min";
  return `${m} min`;
}
function calcETA(items, queueDepth) {
  const maxItemEst = Math.max(...items.map(i => i.estMins));
  const penalty = queueDepth * 0.8;
  return Math.ceil((maxItemEst + penalty) * 2) / 2;
}
function getEtaColor(etaMins, elapsedMins) {
  if (elapsedMins > etaMins) return "bad";
  if (elapsedMins > etaMins * 0.8) return "warn";
  return "good";
}
function getPrepColor(elapsedMs, etaMins) {
  const el = elapsedMs / 60000;
  if (el > etaMins) return "red";
  if (el > etaMins * 0.8) return "amber";
  return "green";
}

/* ─── LIVE TIMER HOOK ───────────────────────────────── */
function useNow(interval = 1000) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), interval);
    return () => clearTimeout(t);
  }, [interval]);
  return now;
}

/* ─── CONFETTI ──────────────────────────────────────── */
function Confetti({ show }) {
  if (!show) return null;
  return (
    <div className="conf-wrap">
      {CC.map((c,i) => (
        <div key={i} className="ccp" style={{
          background:c,left:`${8+i*14}%`,
          animationDelay:`${i*.055}s`,
          width:i%2===0?8:5,height:i%2===0?8:12
        }}/>
      ))}
    </div>
  );
}

/* ─── ORDER CARD ────────────────────────────────────── */
function KDSCard({ order, queueDepth, station, onAccept, onItemDone, onMarkReady, delay, now }) {
  const [expanded, setExpanded] = useState(order.status === "preparing" || order.status === "new");
  const [conf, setConf] = useState(false);

  const etaMins = calcETA(order.items, queueDepth);
  const orderAgeMins = (now - order.createdAt) / 60000;
  const prepElapsed = order.acceptedAt ? now - order.acceptedAt : 0;
  const prepElapsedMins = prepElapsed / 60000;

  const isStale = order.status === "new" && orderAgeMins > 3;
  const isAtRisk = order.status === "preparing" && getPrepColor(prepElapsed, etaMins) === "amber";
  const isOverdue = order.status === "preparing" && getPrepColor(prepElapsed, etaMins) === "red";

  let cls = "kcard";
  if (isOverdue) cls += " stale";
  else if (isAtRisk) cls += " at-risk";
  else if (order.status === "preparing") cls += " preparing";
  else if (order.status === "ready") cls += " ready-card";
  else if (order.status === "new") cls += " new-card";
  else if (order.status === "completed") cls += " completed-card";

  const progPct = order.status === "preparing"
    ? Math.min((prepElapsedMins / etaMins) * 100, 100)
    : order.status === "ready" || order.status === "completed" ? 100
    : (orderAgeMins / (etaMins + queueDepth)) * 40;

  const progColor = isOverdue ? "var(--jam)" : isAtRisk ? "var(--amber)" : "var(--honey)";

  const filteredItems = station === "All"
    ? order.items
    : order.items.filter(i => i.station === station);

  const allDone = order.items.every(i => i.done);

  const handleMarkReady = (e) => {
    e.stopPropagation();
    setConf(true);
    setTimeout(() => { setConf(false); onMarkReady(order.id); }, 900);
  };

  const etaColor = getEtaColor(etaMins, orderAgeMins);
  const prepColor = getPrepColor(prepElapsed, etaMins);

  return (
    <div className={cls}
      style={{ animationDelay:`${delay}s`, opacity:0, animation:`bounceIn .4s ${delay}s ease-out both` }}
      onClick={() => !expanded && setExpanded(true)}
    >
      {/* HEADER */}
      <div className="kc-head">
        <div>
          <div className="kc-table">{order.table} · {order.loc}</div>
          <div className="kc-meta">
            <span className="kc-id">#{order.id}</span>
            {order.status === "preparing" && (
              <span className={`kc-timer ${prepColor==="green"?"timer-green":prepColor==="amber"?"timer-amber":"timer-red"}`}>
                ⏱ Prep: {fmtMs(prepElapsed)}
              </span>
            )}
            {order.status === "new" && (
              <span className={`kc-timer ${isStale?"timer-red":"timer-amber"}`}>
                🕐 {fmtMins(now - order.createdAt)} ago
              </span>
            )}
            {order.status === "ready" && (
              <span className="kc-timer timer-green">✅ Ready</span>
            )}
            {order.status === "completed" && (
              <span className="kc-timer timer-green">✔ Completed</span>
            )}
          </div>
        </div>
        <div style={{display:"flex",flexDirection:"column",alignItems:"flex-end",gap:4}}>
          {(order.status === "new" || order.status === "preparing") && (
            <span className={`eta-badge eta-${etaColor}`}>
              ⏳ ETA ~{etaMins} min
            </span>
          )}
          {order.status === "preparing" && (
            <span style={{fontSize:10,color:"var(--steel)",fontFamily:"'Roboto Mono',monospace"}}>
              / Est {etaMins}m total
            </span>
          )}
        </div>
      </div>

      {/* PROGRESS */}
      <div className="kc-progress">
        <div className="kc-prog-fill" style={{width:`${progPct}%`, background:progColor}}/>
      </div>

      {/* COLLAPSED PREVIEW */}
      {!expanded && (
        <>
          <div className="kc-items-preview">
            {order.items.slice(0,3).map((it,i) => (
              <span key={i} className="kc-item-chip">{it.emoji} {it.qty > 1 ? `${it.name} ×${it.qty}` : it.name}</span>
            ))}
            {order.items.length > 3 && <span className="kc-more">+{order.items.length-3} more</span>}
          </div>
          <div className="kc-foot">
            <span className="kc-total">KES {order.total} · {order.items.length} item{order.items.length!==1?"s":""}</span>
            <span className="kc-expand-hint">Tap to expand ↓</span>
          </div>
        </>
      )}

      {/* EXPANDED */}
      {expanded && (
        <div className="kc-body">
          {/* LIVE PREP TIMER when preparing */}
          {order.status === "preparing" && (
            <div className="prep-live-row">
              <span className="prep-live-label">Live Prep Timer</span>
              <span className={`prep-live-timer`}
                style={{color: prepColor==="green"?"var(--mint)":prepColor==="amber"?"var(--amber)":"var(--jam)"}}>
                {fmtMs(prepElapsed)}
                <span style={{fontSize:10,fontWeight:700,color:"var(--steel)"}}>/ {etaMins}m est</span>
              </span>
            </div>
          )}

          {/* ITEMS */}
          <div className="item-section-label">
            {station !== "All" ? `${station} Station Items` : "Order Items"}
          </div>

          {filteredItems.map((it, i) => {
            const itemElapsed = order.acceptedAt ? now - order.acceptedAt : 0;
            const itemStatus = it.done ? "done"
              : itemElapsed/60000 > it.estMins ? "overdue"
              : itemElapsed/60000 > it.estMins*0.8 ? "atrisk"
              : "ontime";

            return (
              <div key={i}
                className={`kc-item-row${it.done?" done":""}`}
                onClick={e => {
                  e.stopPropagation();
                  if (order.status === "preparing" && !it.done) onItemDone(order.id, i);
                }}
              >
                <div className="ki-left">
                  {order.status === "preparing" && (
                    <div className={`ki-check${it.done?" checked":""}`}>
                      {it.done && <span style={{fontSize:10,color:"#fff"}}>✓</span>}
                    </div>
                  )}
                  <div>
                    <div className="ki-name">{it.emoji} {it.qty > 1 ? `${it.name} ×${it.qty}` : it.name}</div>
                    {it.mods?.length > 0 && <div className="ki-mod">+ {it.mods.join(", ")}</div>}
                    {it.hot && <span className="ki-hot">🔥 Warmed</span>}
                    <div style={{display:"flex",gap:6,marginTop:4,flexWrap:"wrap"}}>
                      <span style={{fontSize:10,color:"var(--steel)",fontWeight:700}}>
                        Est: {it.estMins} min · {it.station}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="ki-row-right">
                  {it.done ? (
                    <span className="ki-done-chip">✓ Done</span>
                  ) : order.status === "preparing" ? (
                    <span className={`ki-status-chip ${itemStatus==="ontime"?"ki-ontime":itemStatus==="atrisk"?"ki-atrisk":"ki-overdue"}`}>
                      {itemStatus==="ontime"?"🟢 On time":itemStatus==="atrisk"?"🟡 Hurry":"🔴 Overdue"}
                    </span>
                  ) : (
                    <span style={{fontSize:11,color:"var(--steel)",fontWeight:700}}>KES {it.price}</span>
                  )}
                </div>
              </div>
            );
          })}

          {order.note ? <div className="kc-note">💬 "{order.note}"</div> : null}

          {/* ACTIONS */}
          <div className="kc-actions" style={{position:"relative"}}>
            <Confetti show={conf}/>
            {order.status === "new" && (
              <button className="accept-btn" onClick={e => { e.stopPropagation(); onAccept(order.id); }}>
                ✅ ACCEPT ORDER
                <span style={{fontSize:11,opacity:.8}}>· Start {etaMins}m timer</span>
              </button>
            )}
            {order.status === "preparing" && (
              <button className="ready-btn" onClick={handleMarkReady}
                disabled={!allDone && filteredItems.some(i=>!i.done)}>
                🟢 ORDER READY
                <span style={{fontSize:11,opacity:.85}}>· {fmtMs(prepElapsed)} prep</span>
              </button>
            )}
            {(order.status === "new" || order.status === "preparing") && (
              <button className="bump-btn" title="Bump / Skip" onClick={e=>e.stopPropagation()}>⚑</button>
            )}
            {(order.status === "ready" || order.status === "completed") && (
              <div style={{flex:1,textAlign:"center",padding:"12px",fontSize:15,fontWeight:700,color:"var(--mint)"}}>
                ✅ {order.status === "ready" ? "Waiting for waiter pickup" : "Order completed"}
              </div>
            )}
          </div>

          {/* COLLAPSE */}
          <div style={{textAlign:"center",marginTop:8}}>
            <button style={{background:"none",border:"none",cursor:"pointer",fontSize:11,color:"var(--steel)",fontWeight:700}}
              onClick={e=>{e.stopPropagation();setExpanded(false);}}>
              ↑ Collapse
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── MAIN APP ──────────────────────────────────────── */
export default function App() {
  const [orders, setOrders] = useState(INITIAL_ORDERS);
  const [tab, setTab] = useState("new");
  const [station, setStation] = useState("All");
  const now = useNow(1000);

  // Simulate new order arriving after 8 seconds
  useEffect(() => {
    const t = setTimeout(() => {
      setOrders(prev => [
        {
          id:"HV-714",table:"Table #9",loc:"Back Corner 🪑⬇️",
          status:"new",acceptedAt:null,createdAt:Date.now(),
          payment:"paid",total:470,note:"",
          items: makeItems([
            {emoji:"🥐",name:"Pain au Chocolat",qty:1,price:350,mods:["Dark Choc"]},
            {emoji:"🍵",name:"Masala Chai",qty:1,price:120,mods:[]},
          ]),
        },
        ...prev
      ]);
    }, 8000);
    return () => clearTimeout(t);
  }, []);

  const accept = useCallback((id) => {
    setOrders(prev => prev.map(o =>
      o.id === id ? { ...o, status:"preparing", acceptedAt: Date.now() } : o
    ));
    setTab("preparing");
  }, []);

  const itemDone = useCallback((orderId, itemIdx) => {
    setOrders(prev => prev.map(o => {
      if (o.id !== orderId) return o;
      const items = o.items.map((it, i) =>
        i === itemIdx ? { ...it, done: true, doneAt: Date.now() } : it
      );
      return { ...o, items };
    }));
  }, []);

  const markReady = useCallback((id) => {
    setOrders(prev => prev.map(o =>
      o.id === id ? { ...o, status:"ready" } : o
    ));
    setTab("ready");
  }, []);

  // Tab counts
  const counts = {
    new: orders.filter(o => o.status==="new").length,
    preparing: orders.filter(o => o.status==="preparing").length,
    ready: orders.filter(o => o.status==="ready").length,
    completed: orders.filter(o => o.status==="completed").length,
  };

  const queueDepth = counts.preparing;

  // Filtered
  const visible = orders.filter(o => {
    if (o.status !== tab) return false;
    if (station === "All") return true;
    return o.items.some(i => i.station === station);
  });

  // Pace stats
  const completedOrders = orders.filter(o => o.status==="completed" || o.status==="ready");
  const avgPrep = 6.2;
  const onTimeRate = 94;

  const TABS = [
    { id:"new", label:"NEW" },
    { id:"preparing", label:"PREPARING" },
    { id:"ready", label:"READY" },
    { id:"completed", label:"COMPLETED" },
  ];
  const STATIONS = ["All", "Pastry", "Ice Cream", "Bakery", "Drinks"];

  return (
    <>
      <style>{S}</style>
      <div className="app">
        <div className="hexbg"/>

        {/* HEADER */}
        <div className="kds-header">
          <div className="kh-main">
            <span className="kh-logo">🍯</span>
            <div>
              <div className="kh-brand">THE <span>HIVE</span> KITCHEN</div>
              <div style={{fontSize:10,color:"rgba(255,255,255,.4)",letterSpacing:".5px",fontWeight:700}}>KITCHEN DISPLAY SYSTEM</div>
            </div>
            <div className="kh-spacer"/>
            <div className="chef-badge">
              <div className="chef-avatar">A</div>
              <div>
                <div className="chef-name">Chef Alex</div>
                <div className="chef-status"><span className="chef-dot"/>Active</div>
              </div>
            </div>
            <span className="live-badge">● LIVE</span>
          </div>

          {/* PACE BAR */}
          <div className="pace-bar">
            <div className="pace-stat">
              <div>
                <div className="ps-label">Avg Prep Today</div>
                <div className={`ps-val ${avgPrep < 7 ? "good" : avgPrep < 10 ? "warn" : "bad"}`}>
                  {avgPrep} min
                </div>
              </div>
            </div>
            <div className="pace-stat">
              <div>
                <div className="ps-label">Queue Depth</div>
                <div className={`ps-val ${queueDepth <= 2 ? "good" : queueDepth <= 4 ? "warn" : "bad"}`}>
                  {queueDepth} active
                </div>
              </div>
            </div>
            <div className="pace-stat">
              <div>
                <div className="ps-label">On-Time Rate</div>
                <div className={`ps-val ${onTimeRate >= 90 ? "good" : onTimeRate >= 75 ? "warn" : "bad"}`}>
                  {onTimeRate}%
                </div>
              </div>
            </div>
            <div className="pace-stat">
              <div>
                <div className="ps-label">Ready for Pickup</div>
                <div className={`ps-val honey`}>{counts.ready}</div>
              </div>
            </div>
            <div className="pace-stat">
              <div>
                <div className="ps-label">Completed Today</div>
                <div className="ps-val" style={{color:"rgba(255,255,255,.6)"}}>{counts.completed + 14}</div>
              </div>
            </div>
          </div>
        </div>

        {/* TABS */}
        <div className="tabs-wrap">
          <div className="tabs">
            {TABS.map(t => {
              const c = counts[t.id];
              const urgent = (t.id==="new" && c > 0) || (t.id==="ready" && c > 0);
              return (
                <button key={t.id} className={`tab-btn${tab===t.id?" on":""}`}
                  onClick={() => setTab(t.id)}>
                  {t.label}
                  {c > 0 && <span className={`tab-count${urgent?" urgent":""}`}>{c}</span>}
                  {t.id === "preparing" && c > 0 && (
                    <span style={{fontSize:9,color:"rgba(255,255,255,.5)",marginLeft:2}}>⏱</span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* STATION FILTER */}
        <div className="station-bar">
          <span className="station-label">Station:</span>
          {STATIONS.map(s => (
            <button key={s} className={`stn-btn${station===s?" on":""}`}
              onClick={() => setStation(s)}>{s}</button>
          ))}
        </div>

        {/* ORDERS */}
        <div className="orders-scroll">
          {visible.length === 0 ? (
            <div className="empty-kds">
              <span className="empty-kds-icon">
                {tab==="new"?"🍽️":tab==="preparing"?"👨‍🍳":tab==="ready"?"🟢":"✅"}
              </span>
              <div className="empty-kds-txt">
                {tab==="new"?"No new orders" :
                 tab==="preparing"?"Nothing in prep right now" :
                 tab==="ready"?"No orders waiting for pickup" :
                 "No completed orders yet"}
              </div>
              <div className="empty-kds-sub">
                {tab==="new"?"New orders will appear here automatically":""}
              </div>
            </div>
          ) : (
            visible.map((o, i) => (
              <KDSCard
                key={o.id}
                order={o}
                queueDepth={queueDepth}
                station={station}
                delay={i * 0.07}
                now={now}
                onAccept={accept}
                onItemDone={itemDone}
                onMarkReady={markReady}
              />
            ))
          )}
        </div>
      </div>
    </>
  );
}
