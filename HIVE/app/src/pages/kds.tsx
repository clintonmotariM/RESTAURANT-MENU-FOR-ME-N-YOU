import { useState, useCallback } from "react";
import { useNavigate } from "react-router";
import { trpc } from "@/providers/trpc";

const S = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,700;1,400&family=Nunito:wght@400;600;700;800;900&family=Roboto+Mono:wght@400;600;700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{--honey:#FFB800;--amber:#FF9500;--mint:#4ECDC4;--jam:#C41E3A;--cream:#FFF9F0;--kraft:#F5F0E8;--choco:#3D2817;--steel:#6B6B6B;}
@keyframes pulseGold{0%,100%{box-shadow:0 0 0 0 rgba(255,184,0,0)}50%{box-shadow:0 0 24px rgba(255,184,0,.55)}}
@keyframes pulseJam{0%,100%{box-shadow:0 0 0 0 rgba(196,30,58,0)}50%{box-shadow:0 0 18px rgba(196,30,58,.5)}}
@keyframes pulseAmber{0%,100%{box-shadow:0 0 0 0 rgba(255,149,0,0)}50%{box-shadow:0 0 18px rgba(255,149,0,.45)}}
@keyframes bounceIn{0%{opacity:0;transform:translateY(18px)scale(.96)}60%{opacity:1;transform:translateY(-4px)scale(1.01)}100%{opacity:1;transform:translateY(0)scale(1)}}
@keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
@keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
@keyframes tickIn{from{transform:scale(1.4);opacity:0}to{transform:scale(1);opacity:1}}
@keyframes readyFlash{0%,100%{background:var(--kraft)}50%{background:rgba(78,205,196,.12)}}
@keyframes confettiUp{0%{transform:translateY(0)rotate(0deg)scale(1);opacity:1}100%{transform:translateY(-80px)rotate(540deg)scale(0);opacity:0}}
@keyframes heatIn{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:scale(1)}}
html,body{height:100%;overflow:hidden;background:#1a0d06;font-family:'Nunito',sans-serif;}
.app{height:100vh;overflow:hidden;display:flex;flex-direction:column;background:var(--cream);max-width:900px;margin:0 auto;box-shadow:0 0 80px rgba(0,0,0,.5);}
.hexbg{position:fixed;inset:0;pointer-events:none;z-index:0;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='54' height='46'%3E%3Cpath d='M27 2L52 15L52 31L27 44L2 31L2 15Z' fill='none' stroke='%23FFB800' stroke-width='.55' opacity='.06' transform='rotate(15,27,23)'/%3E%3C/svg%3E");background-size:54px 46px;}

/* HEADER */
.kds-header{background:var(--choco);padding:0 20px;flex-shrink:0;position:relative;z-index:40;}
.kh-main{display:flex;align-items:center;gap:14px;padding:12px 0 10px;}
.kh-logo{font-size:28px;animation:logoPulse 2.5s ease-in-out infinite;}
.kh-brand{font-family:'Cormorant Garamond',serif;font-size:22px;font-weight:700;color:#fff;}
.kh-brand span{color:var(--honey);}
.kh-spacer{flex:1;}
.chef-badge{display:flex;align-items:center;gap:8px;background:rgba(255,255,255,.08);border-radius:20px;padding:6px 12px;}
.chef-avatar{width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,var(--honey),var(--amber));display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:900;color:#fff;}
.chef-name{font-size:13px;font-weight:800;color:#fff;}
.chef-status{font-size:10px;color:rgba(255,255,255,.5);display:flex;align-items:center;gap:4px;}
.chef-dot{width:6px;height:6px;border-radius:50%;background:#4CAF50;}
.live-badge{background:var(--jam);color:#fff;font-size:10px;font-weight:900;padding:4px 10px;border-radius:10px;letter-spacing:.5px;}
@keyframes logoPulse{0%,100%{transform:scale(1)}50%{transform:scale(1.04)}}

/* PACE BAR */
.pace-bar{display:flex;align-items:center;gap:0;background:rgba(255,255,255,.06);border-top:1px solid rgba(255,255,255,.07);padding:8px 0;overflow-x:auto;scrollbar-width:none;}
.pace-bar::-webkit-scrollbar{display:none}
.pace-stat{display:flex;align-items:center;gap:8px;padding:0 18px;border-right:1px solid rgba(255,255,255,.1);flex-shrink:0;}
.pace-stat:last-child{border-right:none;}
.ps-label{font-size:10px;color:rgba(255,255,255,.45);font-weight:700;letter-spacing:.5px;text-transform:uppercase;}
.ps-val{font-family:'Roboto Mono',monospace;font-size:15px;font-weight:700;}
.ps-val.good{color:var(--mint);}
.ps-val.warn{color:var(--amber);}
.ps-val.bad{color:var(--jam);}
.ps-val.honey{color:var(--honey);}

/* TABS */
.tabs-wrap{background:var(--choco);padding:0 20px 14px;flex-shrink:0;}
.tabs{display:flex;background:rgba(255,255,255,.08);border-radius:14px;padding:4px;gap:3px;}
.tab-btn{flex:1;height:40px;border-radius:10px;border:none;cursor:pointer;font-family:'Nunito',sans-serif;font-size:12px;font-weight:800;color:rgba(255,255,255,.5);background:transparent;transition:all .22s;display:flex;align-items:center;justify-content:center;gap:5px;}
.tab-btn.on{background:#fff;color:var(--choco);}
.tab-btn.on .tab-count{background:var(--honey);color:#fff;}
.tab-count{font-size:10px;font-weight:900;padding:2px 7px;border-radius:8px;background:rgba(255,255,255,.15);color:rgba(255,255,255,.7);}
.tab-count.urgent{background:var(--jam)!important;color:#fff!important;animation:pulseJam .8s ease-in-out infinite;}

/* STATION SELECTOR */
.station-bar{display:flex;align-items:center;gap:8px;padding:12px 20px 0;flex-shrink:0;}
.station-label{font-size:10px;font-weight:800;color:var(--steel);text-transform:uppercase;letter-spacing:.5px;}
.stn-btn{padding:6px 14px;border-radius:18px;border:1.5px solid rgba(61,40,23,.18);background:#fff;color:var(--steel);font-family:'Nunito',sans-serif;font-size:12px;font-weight:700;cursor:pointer;transition:all .2s;}
.stn-btn.on{background:var(--honey);border-color:var(--honey);color:#fff;}

/* ORDERS SCROLL */
.orders-scroll{flex:1;overflow-y:auto;padding:14px 20px 24px;scrollbar-width:thin;scrollbar-color:rgba(255,184,0,.3) transparent;}
.orders-scroll::-webkit-scrollbar{width:4px}
.orders-scroll::-webkit-scrollbar-thumb{background:rgba(255,184,0,.3);border-radius:2px}

/* ORDER CARD */
.kcard{border-radius:18px;border:2px solid rgba(61,40,23,.1);background:var(--kraft);margin-bottom:14px;overflow:hidden;cursor:pointer;box-shadow:0 3px 14px rgba(61,40,23,.08);transition:border-color .3s,box-shadow .3s;animation:bounceIn .4s ease-out both;}
.kcard.new-card{border-color:rgba(255,184,0,.3);}
.kcard.preparing{border-color:var(--honey);animation:pulseGold 2.2s ease-in-out infinite;}
.kcard.ready-card{border-color:var(--mint);animation:readyFlash 2s ease-in-out infinite;}
.kcard.stale{border-color:var(--jam)!important;animation:pulseJam 1.6s ease-in-out infinite!important;}
.kcard.at-risk{border-color:var(--amber);animation:pulseAmber 1.8s ease-in-out infinite;}
.kcard.completed-card{border-color:rgba(78,205,196,.2);opacity:.7;}

.kc-head{display:flex;align-items:flex-start;justify-content:space-between;padding:14px 16px 8px;}
.kc-table{font-size:16px;font-weight:800;color:var(--choco);}
.kc-meta{display:flex;align-items:center;gap:8px;margin-top:3px;}
.kc-id{font-family:'Roboto Mono',monospace;font-size:12px;color:var(--steel);font-weight:600;}
.kc-timer{font-family:'Roboto Mono',monospace;font-size:12px;font-weight:700;padding:2px 8px;border-radius:6px;}
.timer-green{background:#E5F9F7;color:var(--mint);}
.timer-amber{background:#FFF4E5;color:var(--amber);}
.timer-red{background:#FFE5E5;color:var(--jam);}

.kc-eta-row{display:flex;align-items:center;justify-content:space-between;padding:0 16px 8px;}
.eta-badge{font-size:11px;font-weight:800;padding:3px 10px;border-radius:8px;display:flex;align-items:center;gap:4px;}
.eta-good{background:#E5F9F7;color:var(--mint);}
.eta-warn{background:#FFF4E5;color:var(--amber);}
.eta-bad{background:#FFE5E5;color:var(--jam);}
.kc-order-age{font-size:11px;color:var(--steel);font-family:'Roboto Mono',monospace;}

.kc-progress{height:5px;background:rgba(61,40,23,.1);margin:0 16px 10px;border-radius:3px;overflow:hidden;}
.kc-prog-fill{height:100%;border-radius:3px;transition:width .8s ease;}

.kc-items-preview{padding:0 16px 10px;display:flex;align-items:center;gap:6px;flex-wrap:wrap;}
.kc-item-chip{font-size:12px;background:rgba(255,255,255,.7);padding:3px 9px;border-radius:8px;color:var(--choco);font-weight:600;}
.kc-more{font-size:11px;color:var(--steel);font-weight:700;}

.kc-foot{padding:8px 16px 12px;display:flex;align-items:center;justify-content:space-between;border-top:1px solid rgba(61,40,23,.08);}
.kc-total{font-size:13px;font-weight:800;color:var(--steel);}
.kc-expand-hint{font-size:11px;color:var(--honey);font-weight:800;}

/* EXPANDED */
.kc-body{padding:0 16px 14px;animation:fadeIn .28s ease-out;border-top:1px solid rgba(61,40,23,.08);}
.prep-live-row{display:flex;align-items:center;justify-content:space-between;padding:10px 0 8px;}
.prep-live-label{font-size:11px;font-weight:900;letter-spacing:.5px;text-transform:uppercase;color:var(--steel);}
.prep-live-timer{font-family:'Roboto Mono',monospace;font-size:20px;font-weight:700;display:flex;align-items:center;gap:6px;}
.item-section-label{font-size:10px;font-weight:900;color:var(--steel);letter-spacing:.6px;text-transform:uppercase;margin:8px 0 6px;}
.kc-item-row{display:flex;align-items:flex-start;justify-content:space-between;padding:8px 12px;border-radius:10px;margin-bottom:5px;background:rgba(255,255,255,.6);cursor:pointer;transition:background .2s;}
.kc-item-row:hover{background:rgba(255,255,255,.9);}
.kc-item-row.done{opacity:.55;cursor:default;}
.ki-left{display:flex;gap:8px;flex:1;}
.ki-check{width:20px;height:20px;border-radius:50%;border:2px solid rgba(61,40,23,.2);display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:1px;transition:all .2s;}
.ki-check.checked{background:var(--mint);border-color:var(--mint);animation:tickIn .25s cubic-bezier(.175,.885,.32,1.275);}
.ki-name{font-size:14px;font-weight:700;color:var(--choco);}
.ki-mod{font-size:11px;color:var(--steel);margin-top:2px;}
.ki-hot{font-size:9px;font-weight:800;color:var(--jam);background:#FFE5E5;padding:2px 6px;border-radius:5px;margin-top:2px;display:inline-block;}
.ki-row-right{display:flex;flex-direction:column;align-items:flex-end;gap:4px;}
.ki-status-chip{font-size:9.5px;font-weight:800;padding:2px 8px;border-radius:6px;}
.ki-ontime{background:#E5F9F7;color:var(--mint);}
.ki-atrisk{background:#FFF4E5;color:var(--amber);}
.ki-overdue{background:#FFE5E5;color:var(--jam);}
.ki-done-chip{background:#E5F9F7;color:var(--mint);font-size:9px;font-weight:900;padding:2px 8px;border-radius:6px;}
.kc-note{background:#FFF9E6;border-radius:8px;padding:8px 12px;margin:8px 0;font-size:12.5px;font-style:italic;color:var(--choco);opacity:.8;border-left:3px solid var(--honey);}
.kc-actions{display:flex;gap:8px;margin-top:12px;position:relative;}
.accept-btn{flex:1;height:52px;border-radius:26px;border:none;background:linear-gradient(135deg,var(--honey),#FF6B35);color:#fff;font-family:'Nunito',sans-serif;font-size:15px;font-weight:900;cursor:pointer;transition:transform .15s;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 4px 18px rgba(255,184,0,.3);}
.accept-btn:active{transform:scale(.97);}
.ready-btn{flex:1;height:52px;border-radius:26px;border:none;background:linear-gradient(135deg,var(--mint),#36B2AA);color:#fff;font-family:'Nunito',sans-serif;font-size:15px;font-weight:900;cursor:pointer;transition:transform .15s;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 4px 18px rgba(78,205,196,.3);}
.ready-btn:active{transform:scale(.97);}
.bump-btn{height:52px;width:52px;border-radius:26px;border:1.5px solid rgba(61,40,23,.2);background:#fff;font-size:20px;cursor:pointer;transition:all .2s;flex-shrink:0;}
.bump-btn:hover{border-color:var(--honey);background:rgba(255,184,0,.06);}
.conf-wrap{position:absolute;inset:0;pointer-events:none;overflow:visible;}
.ccp{position:absolute;border-radius:2px;bottom:50%;animation:confettiUp .7s ease-out forwards;}

/* EMPTY */
.empty-kds{text-align:center;padding:60px 20px;}
.empty-kds-icon{font-size:64px;display:block;margin-bottom:14px;}
.empty-kds-txt{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:22px;color:var(--choco);opacity:.6;}
.empty-kds-sub{font-size:13px;color:var(--steel);margin-top:6px;}

/* NAV */
.kds-nav{position:fixed;bottom:0;left:0;right:0;display:flex;background:var(--choco);border-top:1px solid rgba(255,255,255,.1);padding:8px 0;z-index:30;}
.kds-nav button{flex:1;background:none;border:none;padding:8px;font-size:11px;font-weight:700;color:rgba(255,255,255,.5);cursor:pointer;}
`;

const CC = ["#FFB800","#FF9500","#4ECDC4","#FF6B35","#FFB800","#C41E3A"];

function fmtMs(ms: number) {
  const s = Math.floor(ms / 1000);
  const m = Math.floor(s / 60);
  const sec = s % 60;
  if (m === 0) return `${sec}s`;
  return `${m}m ${sec.toString().padStart(2,"0")}s`;
}
function fmtMins(ms: number) {
  const m = Math.floor(ms / 60000);
  if (m < 1) return "< 1 min";
  return `${m} min`;
}
function getPrepColor(elapsedMs: number, etaMins: number) {
  const el = elapsedMs / 60000;
  if (el > etaMins) return "red";
  if (el > etaMins * 0.8) return "amber";
  return "green";
}
function getEtaColor(etaMins: number, elapsedMins: number) {
  if (elapsedMins > etaMins) return "bad";
  if (elapsedMins > etaMins * 0.8) return "warn";
  return "good";
}

function Confetti({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <div className="conf-wrap">
      {CC.map((c,i) => (
        <div key={i} className="ccp" style={{ background:c, left:`${8+i*14}%`, animationDelay:`${i*.055}s`, width:i%2===0?8:5, height:i%2===0?8:12 }} />
      ))}
    </div>
  );
}

function KDSCard({ order, queueDepth, onAccept, onMarkReady, delay, now }: {
  order: any; queueDepth: number; onAccept: (id: string) => void;
  onMarkReady: (id: string) => void; delay: number; now: number;
}) {
  const [expanded, setExpanded] = useState(order.status === "new" || order.status === "preparing");
  const [conf, setConf] = useState(false);

  const estMins = 6;
  const orderAgeMins = (now - new Date(order.createdAt).getTime()) / 60000;
  const prepElapsed = order.acceptedAt ? now - new Date(order.acceptedAt).getTime() : 0;
  const prepElapsedMins = prepElapsed / 60000;

  const isStale = order.status === "new" && orderAgeMins > 3;
  const isAtRisk = order.status === "preparing" && getPrepColor(prepElapsed, estMins) === "amber";
  const isOverdue = order.status === "preparing" && getPrepColor(prepElapsed, estMins) === "red";

  let cls = "kcard";
  if (isOverdue) cls += " stale";
  else if (isAtRisk) cls += " at-risk";
  else if (order.status === "preparing") cls += " preparing";
  else if (order.status === "ready") cls += " ready-card";
  else if (order.status === "new") cls += " new-card";
  else if (order.status === "completed") cls += " completed-card";

  const progPct = order.status === "preparing"
    ? Math.min((prepElapsedMins / estMins) * 100, 100)
    : order.status === "ready" || order.status === "completed" ? 100
    : (orderAgeMins / (estMins + queueDepth)) * 40;

  const progColor = isOverdue ? "var(--jam)" : isAtRisk ? "var(--amber)" : "var(--honey)";

  const items = order.items || [];

  const handleMarkReady = (e: React.MouseEvent) => {
    e.stopPropagation();
    setConf(true);
    setTimeout(() => { setConf(false); onMarkReady(order.id); }, 900);
  };

  const etaColor = getEtaColor(estMins, orderAgeMins);
  const prepColor = getPrepColor(prepElapsed, estMins);

  return (
    <div className={cls} style={{ animationDelay: `${delay}s`, opacity: 0, animation: `bounceIn .4s ${delay}s ease-out both` }}
      onClick={() => !expanded && setExpanded(true)}>
      <div className="kc-head">
        <div>
          <div className="kc-table">Order #{order.orderNumber || order.id?.slice(-3)}</div>
          <div className="kc-meta">
            <span className="kc-id">#{order.id}</span>
            {order.status === "preparing" && (
              <span className={`kc-timer ${prepColor === "green" ? "timer-green" : prepColor === "amber" ? "timer-amber" : "timer-red"}`}>
                ⏱ Prep: {fmtMs(prepElapsed)}
              </span>
            )}
            {order.status === "new" && (
              <span className={`kc-timer ${isStale ? "timer-red" : "timer-amber"}`}>
                🕐 {fmtMins(now - new Date(order.createdAt).getTime())} ago
              </span>
            )}
            {order.status === "ready" && <span className="kc-timer timer-green">✅ Ready</span>}
            {order.status === "completed" && <span className="kc-timer timer-green">✔ Completed</span>}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4 }}>
          {(order.status === "new" || order.status === "preparing") && (
            <span className={`eta-badge eta-${etaColor}`}>⏳ ETA ~{estMins} min</span>
          )}
        </div>
      </div>

      <div className="kc-progress">
        <div className="kc-prog-fill" style={{ width: `${progPct}%`, background: progColor }} />
      </div>

      {!expanded && (
        <>
          <div className="kc-items-preview">
            {items.slice(0, 3).map((it: any, i: number) => (
              <span key={i} className="kc-item-chip">🍽️ {it.quantity > 1 ? `${it.menuItemId} ×${it.quantity}` : it.menuItemId}</span>
            ))}
            {items.length > 3 && <span className="kc-more">+{items.length - 3} more</span>}
          </div>
          <div className="kc-foot">
            <span className="kc-total">KES {order.total} · {items.length} item{items.length !== 1 ? "s" : ""}</span>
            <span className="kc-expand-hint">Tap to expand ↓</span>
          </div>
        </>
      )}

      {expanded && (
        <div className="kc-body">
          {order.status === "preparing" && (
            <div className="prep-live-row">
              <span className="prep-live-label">Live Prep Timer</span>
              <span className="prep-live-timer" style={{ color: prepColor === "green" ? "var(--mint)" : prepColor === "amber" ? "var(--amber)" : "var(--jam)" }}>
                {fmtMs(prepElapsed)}<span style={{ fontSize: 10, fontWeight: 700, color: "var(--steel)" }}>/ {estMins}m est</span>
              </span>
            </div>
          )}

          <div className="item-section-label">Order Items</div>

          {items.map((it: any, i: number) => {
            const itemStatus = it.done ? "done"
              : prepElapsed / 60000 > 6 ? "overdue"
              : prepElapsed / 60000 > 4 ? "atrisk"
              : "ontime";
            return (
              <div key={i} className={`kc-item-row${it.done ? " done" : ""}`}>
                <div className="ki-left">
                  {order.status === "preparing" && (
                    <div className={`ki-check${it.done ? " checked" : ""}`}>
                      {it.done && <span style={{ fontSize: 10, color: "#fff" }}>✓</span>}
                    </div>
                  )}
                  <div>
                    <div className="ki-name">🍽️ {it.quantity > 1 ? `${it.menuItemId} ×${it.quantity}` : it.menuItemId}</div>
                    {it.modifiers?.length > 0 && <div className="ki-mod">+ {it.modifiers.map((m: any) => m.modifierName || m).join(", ")}</div>}
                  </div>
                </div>
                <div className="ki-row-right">
                  {it.done ? <span className="ki-done-chip">✓ Done</span>
                    : order.status === "preparing" ? (
                      <span className={`ki-status-chip ${itemStatus === "ontime" ? "ki-ontime" : itemStatus === "atrisk" ? "ki-atrisk" : "ki-overdue"}`}>
                        {itemStatus === "ontime" ? "🟢 On time" : itemStatus === "atrisk" ? "🟡 Hurry" : "🔴 Overdue"}
                      </span>
                    ) : <span style={{ fontSize: 11, color: "var(--steel)", fontWeight: 700 }}>KES {it.unitPrice}</span>}
                </div>
              </div>
            );
          })}

          {order.customerNote ? <div className="kc-note">💬 "{order.customerNote}"</div> : null}

          <div className="kc-actions">
            <Confetti show={conf} />
            {order.status === "new" && (
              <button className="accept-btn" onClick={e => { e.stopPropagation(); onAccept(order.id); }}>
                ✅ ACCEPT ORDER
              </button>
            )}
            {order.status === "preparing" && (
              <button className="ready-btn" onClick={handleMarkReady}>
                🟢 ORDER READY
              </button>
            )}
            {(order.status === "ready" || order.status === "completed") && (
              <div style={{ flex: 1, textAlign: "center", padding: "12px", fontSize: 15, fontWeight: 700, color: "var(--mint)" }}>
                ✅ {order.status === "ready" ? "Waiting for waiter pickup" : "Order completed"}
              </div>
            )}
          </div>

          <div style={{ textAlign: "center", marginTop: 8 }}>
            <button style={{ background: "none", border: "none", cursor: "pointer", fontSize: 11, color: "var(--steel)", fontWeight: 700 }}
              onClick={e => { e.stopPropagation(); setExpanded(false); }}>↑ Collapse</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default function KdsApp() {
  const [tab, setTab] = useState("new");
  const [station, setStation] = useState("All");
  const navigate = useNavigate();
  const now = Date.now();

  const { data: orders, isLoading } = trpc.kds.activeOrders.useQuery(undefined, { refetchInterval: 3000 });

  const acceptMut = trpc.kds.acceptOrder.useMutation();
  const readyMut = trpc.kds.completeItem.useMutation();

  const utils = trpc.useUtils();

  const handleAccept = useCallback((id: string) => {
    acceptMut.mutate({ orderId: id, staffId: "staff-k1" }, {
      onSuccess: () => utils.kds.activeOrders.invalidate(),
    });
    setTab("preparing");
  }, [acceptMut, utils]);

  const handleMarkReady = useCallback((id: string) => {
    readyMut.mutate({ orderItemId: id, staffId: "staff-k1" }, {
      onSuccess: () => utils.kds.activeOrders.invalidate(),
    });
    setTab("ready");
  }, [readyMut, utils]);

  const allOrders = orders || [];

  const counts = {
    new: allOrders.filter((o: any) => o.status === "pending").length,
    preparing: allOrders.filter((o: any) => o.status === "preparing").length,
    ready: allOrders.filter((o: any) => o.status === "ready").length,
    completed: allOrders.filter((o: any) => o.status === "served" || o.status === "completed").length,
  };

  const visible = allOrders.filter((o: any) => {
    const statusMap: Record<string, string> = { new: "pending", preparing: "preparing", ready: "ready", completed: "completed" };
    const matchesTab = o.status === statusMap[tab] || (tab === "completed" && (o.status === "served" || o.status === "completed"));
    return matchesTab;
  });

  const queueDepth = counts.preparing;
  const completedCount = counts.completed + 14;
  const avgPrep = 6.2;
  const onTimeRate = 94;

  const TABS = [
    { id: "new", label: "NEW" },
    { id: "preparing", label: "PREPARING" },
    { id: "ready", label: "READY" },
    { id: "completed", label: "COMPLETED" },
  ];

  return (
    <>
      <style>{S}</style>
      <div className="app">
        <div className="hexbg" />
        <div className="kds-header">
          <div className="kh-main">
            <span className="kh-logo">🍯</span>
            <div>
              <div className="kh-brand">THE <span>HIVE</span> KITCHEN</div>
              <div style={{ fontSize: 10, color: "rgba(255,255,255,.4)", letterSpacing: ".5px", fontWeight: 700 }}>KITCHEN DISPLAY SYSTEM</div>
            </div>
            <div className="kh-spacer" />
            <div className="chef-badge">
              <div className="chef-avatar">A</div>
              <div><div className="chef-name">Chef Alex</div><div className="chef-status"><span className="chef-dot" />Active</div></div>
            </div>
            <span className="live-badge">● LIVE</span>
          </div>
          <div className="pace-bar">
            <div className="pace-stat"><div><div className="ps-label">Avg Prep Today</div><div className={`ps-val ${avgPrep < 7 ? "good" : "warn"}`}>{avgPrep} min</div></div></div>
            <div className="pace-stat"><div><div className="ps-label">Queue Depth</div><div className={`ps-val ${queueDepth <= 2 ? "good" : "warn"}`}>{queueDepth} active</div></div></div>
            <div className="pace-stat"><div><div className="ps-label">On-Time Rate</div><div className={`ps-val ${onTimeRate >= 90 ? "good" : "warn"}`}>{onTimeRate}%</div></div></div>
            <div className="pace-stat"><div><div className="ps-label">Ready for Pickup</div><div className="ps-val honey">{counts.ready}</div></div></div>
            <div className="pace-stat"><div><div className="ps-label">Completed Today</div><div className="ps-val" style={{ color: "rgba(255,255,255,.6)" }}>{completedCount}</div></div></div>
          </div>
        </div>

        <div className="tabs-wrap">
          <div className="tabs">
            {TABS.map(t => {
              const c = counts[t.id as keyof typeof counts];
              const urgent = (t.id === "new" && c > 0) || (t.id === "ready" && c > 0);
              return (
                <button key={t.id} className={`tab-btn${tab === t.id ? " on" : ""}`} onClick={() => setTab(t.id)}>
                  {t.label}{c > 0 && <span className={`tab-count${urgent ? " urgent" : ""}`}>{c}</span>}
                </button>
              );
            })}
          </div>
        </div>

        <div className="station-bar">
          <span className="station-label">Station:</span>
          {["All", "Pastry", "Ice Cream", "Bakery", "Drinks"].map(s => (
            <button key={s} className={`stn-btn${station === s ? " on" : ""}`} onClick={() => setStation(s)}>{s}</button>
          ))}
        </div>

        <div className="orders-scroll">
          {isLoading ? (
            <div className="empty-kds"><div className="empty-kds-icon">⏳</div><div className="empty-kds-txt">Loading orders...</div></div>
          ) : visible.length === 0 ? (
            <div className="empty-kds">
              <span className="empty-kds-icon">{tab === "new" ? "🍽️" : tab === "preparing" ? "👨‍🍳" : tab === "ready" ? "🟢" : "✅"}</span>
              <div className="empty-kds-txt">{tab === "new" ? "No new orders" : tab === "preparing" ? "Nothing in prep" : tab === "ready" ? "No orders waiting" : "No completed orders"}</div>
            </div>
          ) : visible.map((o: any, i: number) => (
            <KDSCard key={o.id} order={o} queueDepth={queueDepth} delay={i * 0.07} now={now}
              onAccept={handleAccept} onMarkReady={handleMarkReady} />
          ))}
        </div>

        <div className="kds-nav">
          <button onClick={() => navigate("/waiter")}>📋 Orders</button>
          <button onClick={() => navigate("/")}>🏠 Customer</button>
          <button onClick={() => navigate("/manager")}>📊 Manager</button>
        </div>
      </div>
    </>
  );
}
