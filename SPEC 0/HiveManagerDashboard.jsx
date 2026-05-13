
import { useState, useEffect, useRef, useCallback } from "react";

const S = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,700;1,400&family=Nunito:wght@400;600;700;800;900&family=Roboto+Mono:wght@400;600;700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{
  --honey:#FFB800;--amber:#FF9500;--mint:#4ECDC4;--jam:#C41E3A;
  --cream:#FFF9F0;--kraft:#F5F0E8;--choco:#3D2817;--steel:#6B6B6B;
  --frost:#fff;--spring:cubic-bezier(.175,.885,.32,1.275);
}
@keyframes pulseGold{0%,100%{box-shadow:0 0 0 0 rgba(255,184,0,0)}50%{box-shadow:0 0 18px rgba(255,184,0,.5)}}
@keyframes pulseMint{0%,100%{box-shadow:0 0 0 0 rgba(78,205,196,0)}50%{box-shadow:0 0 14px rgba(78,205,196,.5)}}
@keyframes pulseJam{0%,100%{box-shadow:0 0 0 0 rgba(196,30,58,0)}50%{box-shadow:0 0 14px rgba(196,30,58,.45)}}
@keyframes bounceIn{0%{opacity:0;transform:translateY(14px)scale(.97)}60%{opacity:1;transform:translateY(-3px)scale(1.01)}100%{opacity:1;transform:translateY(0)scale(1)}}
@keyframes fadeIn{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:translateY(0)}}
@keyframes slideDown{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}
@keyframes slideUp{from{transform:translateY(110%)}to{transform:translateY(0)}}
@keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
@keyframes countIn{from{transform:scale(1.3);opacity:0}to{transform:scale(1);opacity:1}}
@keyframes barGrow{from{width:0}to{width:var(--w)}}
@keyframes heatIn{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:scale(1)}}
@keyframes tickIn{from{transform:scale(1.4);opacity:0}to{transform:scale(1);opacity:1}}
@keyframes liveBlip{0%,100%{opacity:1}50%{opacity:.3}}

html,body{height:100%;overflow:hidden;background:#1a0d06;font-family:'Nunito',sans-serif;}
.app{height:100vh;overflow:hidden;display:flex;flex-direction:column;background:var(--cream);
  max-width:1100px;margin:0 auto;box-shadow:0 0 80px rgba(0,0,0,.5);}
.hexbg{position:fixed;inset:0;pointer-events:none;z-index:0;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='54' height='46'%3E%3Cpath d='M27 2L52 15L52 31L27 44L2 31L2 15Z' fill='none' stroke='%23FFB800' stroke-width='.55' opacity='.07'/%3E%3C/svg%3E");
  background-size:54px 46px;}

/* ═══ MAIN LAYOUT ═══ */
.layout{display:flex;flex:1;overflow:hidden;position:relative;z-index:1;}

/* ═══ SIDEBAR ═══ */
.sidebar{
  width:220px;flex-shrink:0;background:var(--choco);
  display:flex;flex-direction:column;overflow:hidden;
}
.sb-brand{padding:20px 18px 16px;border-bottom:1px solid rgba(255,255,255,.08);}
.sb-logo{font-size:28px;}
.sb-title{font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:700;color:#fff;margin-top:2px;}
.sb-sub{font-size:10px;color:rgba(255,255,255,.4);font-weight:700;letter-spacing:.5px;margin-top:2px;}
.sb-nav{flex:1;padding:12px 10px;overflow-y:auto;}
.sb-section{font-size:9px;font-weight:900;color:rgba(255,255,255,.3);letter-spacing:.8px;text-transform:uppercase;
  padding:10px 8px 5px;}
.nav-btn{width:100%;display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;border:none;
  background:transparent;cursor:pointer;transition:background .18s;text-align:left;margin-bottom:2px;}
.nav-btn:hover{background:rgba(255,255,255,.07);}
.nav-btn.on{background:rgba(255,184,0,.18);border:1px solid rgba(255,184,0,.28);}
.nav-icon{font-size:17px;flex-shrink:0;}
.nav-label{font-family:'Nunito',sans-serif;font-size:13px;font-weight:700;color:rgba(255,255,255,.7);}
.nav-btn.on .nav-label{color:var(--honey);}
.nav-badge{margin-left:auto;background:var(--jam);color:#fff;border-radius:8px;
  font-size:9px;font-weight:900;padding:2px 6px;}
.sb-footer{padding:14px 18px;border-top:1px solid rgba(255,255,255,.08);}
.sf-waiter{display:flex;align-items:center;gap:8px;}
.sf-av{width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,var(--honey),var(--amber));
  display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:900;color:#fff;}
.sf-name{font-size:13px;font-weight:700;color:rgba(255,255,255,.8);}
.sf-role{font-size:10px;color:rgba(255,255,255,.4);}

/* ═══ MAIN CONTENT ═══ */
.main{flex:1;overflow:hidden;display:flex;flex-direction:column;}
.top-bar{
  background:#fff;border-bottom:1px solid rgba(255,184,0,.12);
  padding:0 22px;height:58px;display:flex;align-items:center;gap:12px;
  flex-shrink:0;
}
.tb-title{font-family:'Cormorant Garamond',serif;font-size:22px;font-weight:700;color:var(--choco);}
.tb-sub{font-size:12px;color:var(--steel);}
.tb-spacer{flex:1;}
.tb-live{display:flex;align-items:center;gap:6px;background:rgba(78,205,196,.1);
  padding:5px 12px;border-radius:20px;border:1px solid rgba(78,205,196,.25);}
.live-dot{width:7px;height:7px;border-radius:50%;background:var(--mint);animation:liveBlip 1.2s ease-in-out infinite;}
.tb-date{font-size:12px;color:var(--steel);font-family:'Roboto Mono',monospace;}
.tb-btn{width:36px;height:36px;border-radius:18px;border:none;background:transparent;cursor:pointer;
  font-size:17px;display:flex;align-items:center;justify-content:center;transition:background .2s;position:relative;}
.tb-btn:hover{background:rgba(255,184,0,.1);}
.tb-badge{position:absolute;top:-1px;right:-1px;background:var(--jam);color:#fff;border-radius:50%;
  width:15px;height:15px;font-size:8px;font-weight:900;display:flex;align-items:center;justify-content:center;}

.content{flex:1;overflow-y:auto;padding:20px 22px 30px;scrollbar-width:thin;scrollbar-color:rgba(255,184,0,.3) transparent;}
.content::-webkit-scrollbar{width:4px}
.content::-webkit-scrollbar-thumb{background:rgba(255,184,0,.3);border-radius:2px}

/* ═══ SECTION HEADER ═══ */
.sec-hdr{display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;}
.sec-title{font-family:'Cormorant Garamond',serif;font-size:24px;font-weight:700;color:var(--choco);}
.sec-sub{font-size:12px;color:var(--steel);margin-top:2px;}
.ghost-btn{padding:8px 16px;border-radius:20px;border:1.5px solid rgba(255,184,0,.35);background:transparent;
  color:var(--choco);font-family:'Nunito',sans-serif;font-size:12px;font-weight:700;cursor:pointer;transition:all .2s;}
.ghost-btn:hover{background:var(--honey);color:#fff;border-color:var(--honey);}
.cta-btn{padding:9px 18px;border-radius:20px;border:none;background:linear-gradient(135deg,var(--honey),#FF6B35);
  color:#fff;font-family:'Nunito',sans-serif;font-size:12px;font-weight:900;cursor:pointer;transition:transform .15s;}
.cta-btn:active{transform:scale(.97);}

/* ═══ METRIC CARDS ═══ */
.metrics-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:20px;}
@media(max-width:800px){.metrics-grid{grid-template-columns:repeat(2,1fr);}}
.metric-card{background:#fff;border-radius:16px;padding:18px;
  box-shadow:0 3px 14px rgba(61,40,23,.07);animation:bounceIn .45s ease-out both;position:relative;overflow:hidden;}
.mc-icon{font-size:28px;margin-bottom:8px;}
.mc-val{font-family:'Cormorant Garamond',serif;font-size:32px;font-weight:700;color:var(--choco);line-height:1;}
.mc-val.shine{background:linear-gradient(90deg,var(--honey),var(--amber));
  -webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
  animation:shimmer 3s linear infinite;background-size:200% auto;}
.mc-label{font-size:12px;color:var(--steel);font-weight:700;margin-top:4px;}
.mc-delta{display:flex;align-items:center;gap:4px;margin-top:8px;font-size:11px;font-weight:800;}
.delta-up{color:var(--mint);}
.delta-down{color:var(--jam);}
.mc-accent{position:absolute;top:0;right:0;width:4px;height:100%;border-radius:0 16px 16px 0;}

/* ═══ TWO-COL ROW ═══ */
.two-col{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px;}
@media(max-width:700px){.two-col{grid-template-columns:1fr;}}
.panel{background:#fff;border-radius:16px;padding:18px;box-shadow:0 3px 14px rgba(61,40,23,.07);}
.panel-title{font-family:'Cormorant Garamond',serif;font-size:17px;font-weight:700;color:var(--choco);margin-bottom:14px;
  display:flex;align-items:center;justify-content:space-between;}
.panel-link{font-size:11px;color:var(--honey);font-weight:800;background:none;border:none;cursor:pointer;}

/* LIVE ORDERS WIDGET */
.low-item{display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:10px;
  background:var(--kraft);margin-bottom:6px;transition:background .2s;cursor:pointer;}
.low-item:hover{background:rgba(255,184,0,.08);}
.low-table{font-size:13px;font-weight:800;color:var(--choco);flex:1;}
.low-id{font-size:10px;color:var(--steel);font-family:'Roboto Mono',monospace;}
.low-status{font-size:10px;font-weight:900;padding:3px 9px;border-radius:7px;white-space:nowrap;}
.ls-new{background:rgba(255,184,0,.12);color:var(--honey);}
.ls-prep{background:#FFF4E5;color:var(--amber);}
.ls-ready{background:#E5F9F7;color:var(--mint);animation:pulseMint 2s ease-in-out infinite;}
.ls-served{background:#F0F0F0;color:var(--steel);}
.low-age{font-size:10px;color:var(--steel);font-family:'Roboto Mono',monospace;flex-shrink:0;}

/* ACTIVITY FEED */
.af-item{display:flex;gap:10px;padding:8px 0;border-bottom:1px solid rgba(0,0,0,.05);animation:fadeIn .3s ease-out;}
.af-item:last-child{border:none;}
.af-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0;margin-top:5px;}
.af-txt{font-size:12.5px;color:var(--choco);line-height:1.45;flex:1;}
.af-txt strong{font-weight:800;}
.af-time{font-size:10px;color:var(--steel);font-family:'Roboto Mono',monospace;flex-shrink:0;}

/* ═══ ORDERS TABLE ═══ */
.filter-row{display:flex;gap:8px;margin-bottom:14px;flex-wrap:wrap;}
.filter-pill{padding:6px 14px;border-radius:18px;border:1.5px solid rgba(61,40,23,.14);background:#fff;
  color:var(--steel);font-family:'Nunito',sans-serif;font-size:12px;font-weight:700;cursor:pointer;transition:all .2s;}
.filter-pill.on{background:var(--honey);border-color:var(--honey);color:#fff;}
.search-wrap{display:flex;align-items:center;gap:8px;background:#fff;border-radius:22px;
  border:1.5px solid rgba(255,184,0,.22);padding:8px 14px;width:220px;margin-left:auto;}
.search-wrap input{border:none;outline:none;font-family:'Nunito',sans-serif;font-size:13px;color:var(--choco);width:100%;background:transparent;}
.search-wrap input::placeholder{color:rgba(61,40,23,.35);}
.orders-table{width:100%;background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 3px 14px rgba(61,40,23,.07);}
.ot-head{display:grid;grid-template-columns:90px 80px 1fr 80px 90px 100px;gap:12px;
  padding:11px 16px;background:var(--kraft);font-size:10px;font-weight:900;color:var(--steel);
  text-transform:uppercase;letter-spacing:.5px;}
.ot-row{display:grid;grid-template-columns:90px 80px 1fr 80px 90px 100px;gap:12px;
  padding:12px 16px;border-bottom:1px solid rgba(0,0,0,.05);align-items:center;
  transition:background .15s;cursor:pointer;animation:fadeIn .3s ease-out both;}
.ot-row:hover{background:rgba(255,184,0,.04);}
.ot-row:last-child{border:none;}
.ot-id{font-family:'Roboto Mono',monospace;font-size:12px;font-weight:600;color:var(--choco);}
.ot-table{font-size:13px;font-weight:700;color:var(--choco);}
.ot-items{font-size:12px;color:var(--steel);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;}
.ot-amt{font-size:13px;font-weight:800;color:var(--choco);}
.ot-status{font-size:10px;font-weight:900;padding:3px 9px;border-radius:7px;display:inline-flex;align-items:center;gap:4px;}
.ot-actions{display:flex;gap:6px;}
.ot-act-btn{padding:4px 10px;border-radius:8px;border:1px solid rgba(61,40,23,.14);background:transparent;
  font-family:'Nunito',sans-serif;font-size:11px;font-weight:700;color:var(--choco);cursor:pointer;transition:all .15s;}
.ot-act-btn:hover{background:var(--honey);border-color:var(--honey);color:#fff;}
.ot-act-btn.danger{border-color:rgba(196,30,58,.3);color:var(--jam);}
.ot-act-btn.danger:hover{background:var(--jam);border-color:var(--jam);color:#fff;}

/* ═══ MENU MANAGEMENT ═══ */
.menu-layout{display:grid;grid-template-columns:180px 1fr;gap:16px;}
.cat-sidebar{background:#fff;border-radius:14px;padding:14px;box-shadow:0 3px 14px rgba(61,40,23,.07);
  display:flex;flex-direction:column;gap:4px;}
.cat-side-title{font-size:10px;font-weight:900;color:var(--steel);text-transform:uppercase;letter-spacing:.6px;margin-bottom:8px;}
.cat-item{display:flex;align-items:center;gap:8px;padding:9px 11px;border-radius:10px;cursor:pointer;transition:background .18s;border:none;background:transparent;text-align:left;width:100%;}
.cat-item:hover{background:var(--kraft);}
.cat-item.on{background:rgba(255,184,0,.12);border:1px solid rgba(255,184,0,.25);}
.cat-item-icon{font-size:18px;}
.cat-item-name{font-size:13px;font-weight:700;color:var(--choco);}
.cat-item.on .cat-item-name{color:var(--honey);}
.cat-count{margin-left:auto;font-size:10px;color:var(--steel);font-weight:700;}

.menu-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:12px;}
.menu-card{background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 2px 10px rgba(61,40,23,.07);
  cursor:pointer;transition:all .2s;animation:bounceIn .4s ease-out both;}
.menu-card:hover{transform:translateY(-3px);box-shadow:0 6px 20px rgba(255,184,0,.15);}
.mc-img{height:90px;background:linear-gradient(135deg,var(--kraft),#FFE4B5);
  display:flex;align-items:center;justify-content:center;font-size:44px;position:relative;}
.mc-toggle{position:absolute;top:8px;right:8px;}
.toggle-sw{width:34px;height:19px;border-radius:10px;cursor:pointer;transition:background .2s;
  border:none;position:relative;}
.toggle-sw.on{background:var(--mint);}
.toggle-sw.off{background:#ddd;}
.toggle-knob{width:15px;height:15px;border-radius:50%;background:#fff;position:absolute;top:2px;
  box-shadow:0 1px 4px rgba(0,0,0,.2);transition:left .2s;}
.toggle-knob.on{left:17px;}
.toggle-knob.off{left:2px;}
.mc-body{padding:10px 12px 12px;}
.mc-name{font-size:13px;font-weight:800;color:var(--choco);line-height:1.2;}
.mc-price{font-size:14px;font-weight:900;color:var(--honey);margin-top:3px;font-family:'Roboto Mono',monospace;}
.mc-tags{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px;}
.dietary-tag{font-size:9px;font-weight:800;padding:2px 6px;border-radius:5px;}
.dt-vegan{background:#E5F9F7;color:var(--mint);}
.dt-veg{background:#E5FFE5;color:#4CAF50;}
.dt-gf{background:#FFF4E5;color:var(--amber);}
.mc-edit-btn{width:100%;margin-top:8px;padding:7px;border-radius:8px;border:1px solid rgba(255,184,0,.3);
  background:transparent;font-family:'Nunito',sans-serif;font-size:11px;font-weight:800;color:var(--honey);cursor:pointer;transition:all .2s;}
.mc-edit-btn:hover{background:var(--honey);color:#fff;}

/* EDIT MODAL */
.modal-veil{position:fixed;inset:0;background:rgba(61,40,23,.5);backdrop-filter:blur(8px);z-index:500;
  display:flex;align-items:center;justify-content:center;padding:20px;}
.modal-box{background:#fff;border-radius:20px;width:100%;max-width:480px;max-height:90vh;overflow-y:auto;
  animation:bounceIn .38s var(--spring);}
.modal-hdr{padding:20px 22px 16px;border-bottom:1px solid rgba(0,0,0,.07);display:flex;align-items:center;justify-content:space-between;}
.modal-title{font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:700;color:var(--choco);}
.modal-close{background:none;border:none;cursor:pointer;font-size:20px;color:var(--steel);}
.modal-body{padding:18px 22px;}
.field-group{margin-bottom:14px;}
.field-label{font-size:11px;font-weight:900;color:var(--steel);text-transform:uppercase;letter-spacing:.5px;margin-bottom:5px;}
.field-input{width:100%;padding:10px 13px;border:1.5px solid rgba(61,40,23,.14);border-radius:10px;
  font-family:'Nunito',sans-serif;font-size:14px;color:var(--choco);outline:none;transition:border-color .2s;}
.field-input:focus{border-color:var(--honey);}
.field-row{display:grid;grid-template-columns:1fr 1fr;gap:12px;}
.tag-row{display:flex;gap:6px;flex-wrap:wrap;}
.tag-toggle{padding:6px 12px;border-radius:18px;border:1.5px solid rgba(61,40,23,.14);background:#fff;
  font-family:'Nunito',sans-serif;font-size:12px;font-weight:700;color:var(--steel);cursor:pointer;transition:all .2s;}
.tag-toggle.on{background:var(--mint);border-color:var(--mint);color:#fff;}
.station-row{display:flex;gap:6px;}
.station-tag{padding:7px 13px;border-radius:18px;border:1.5px solid rgba(61,40,23,.14);background:#fff;
  font-family:'Nunito',sans-serif;font-size:12px;font-weight:700;color:var(--steel);cursor:pointer;transition:all .2s;}
.station-tag.on{background:var(--honey);border-color:var(--honey);color:#fff;}
.modal-footer{padding:14px 22px 20px;display:flex;gap:10px;border-top:1px solid rgba(0,0,0,.07);}
.save-btn{flex:2;padding:13px;border-radius:12px;border:none;
  background:linear-gradient(135deg,var(--honey),#FF6B35);color:#fff;
  font-family:'Nunito',sans-serif;font-size:14px;font-weight:900;cursor:pointer;transition:transform .15s;}
.save-btn:active{transform:scale(.97);}
.delete-btn{flex:1;padding:13px;border-radius:12px;border:1.5px solid rgba(196,30,58,.3);background:transparent;
  color:var(--jam);font-family:'Nunito',sans-serif;font-size:13px;font-weight:700;cursor:pointer;transition:all .2s;}
.delete-btn:hover{background:var(--jam);color:#fff;}

/* ═══ STAFF TABLE ═══ */
.staff-table{background:#fff;border-radius:14px;overflow:hidden;box-shadow:0 3px 14px rgba(61,40,23,.07);}
.st-head{display:grid;grid-template-columns:180px 90px 100px 1fr 80px 80px;gap:12px;
  padding:11px 16px;background:var(--kraft);font-size:10px;font-weight:900;color:var(--steel);text-transform:uppercase;letter-spacing:.5px;}
.st-row{display:grid;grid-template-columns:180px 90px 100px 1fr 80px 80px;gap:12px;
  padding:12px 16px;border-bottom:1px solid rgba(0,0,0,.05);align-items:center;animation:fadeIn .3s ease-out both;}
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

/* ═══ REPORTS ═══ */
.reports-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:16px;}
@media(max-width:700px){.reports-grid{grid-template-columns:1fr;}}

/* BAR CHART */
.bar-chart{display:flex;align-items:flex-end;gap:6px;height:100px;padding-bottom:4px;}
.bar-col{flex:1;display:flex;flex-direction:column;align-items:center;gap:4px;}
.bar-seg{width:100%;border-radius:4px 4px 0 0;transition:height .4s ease;}
.bar-label{font-size:9px;color:var(--steel);font-weight:700;white-space:nowrap;}
.bar-val{font-size:9px;color:var(--choco);font-weight:800;}

/* HEATMAP */
.heatmap{display:grid;grid-template-columns:repeat(12,1fr);gap:3px;}
.heat-cell{height:24px;border-radius:4px;display:flex;align-items:center;justify-content:center;
  font-size:8px;font-weight:700;color:#fff;animation:heatIn .4s ease-out both;}

/* TOP ITEMS */
.top-item-row{display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid rgba(0,0,0,.05);}
.top-item-row:last-child{border:none;}
.top-rank{font-size:11px;font-weight:900;color:var(--steel);width:16px;}
.top-emoji{font-size:20px;}
.top-name{font-size:13px;font-weight:700;color:var(--choco);flex:1;}
.top-bar-wrap{width:80px;height:6px;background:#F0F0F0;border-radius:3px;overflow:hidden;}
.top-bar-fill{height:100%;border-radius:3px;background:var(--honey);animation:barGrow .6s ease-out both;}
.top-count{font-size:12px;font-weight:800;color:var(--steel);font-family:'Roboto Mono',monospace;}

/* ═══ SETTINGS ═══ */
.settings-grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;}
@media(max-width:700px){.settings-grid{grid-template-columns:1fr;}}
.settings-card{background:#fff;border-radius:14px;padding:18px;box-shadow:0 3px 14px rgba(61,40,23,.07);}
.sc-title{font-family:'Cormorant Garamond',serif;font-size:17px;font-weight:700;color:var(--choco);margin-bottom:14px;
  display:flex;align-items:center;gap:8px;}
.qr-preview{width:120px;height:120px;background:var(--kraft);border-radius:12px;
  display:flex;align-items:center;justify-content:center;font-size:56px;
  border:2px solid rgba(255,184,0,.2);margin:0 auto 12px;}
.table-select{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px;}
.ts-btn{padding:6px 12px;border-radius:10px;border:1.5px solid rgba(61,40,23,.14);background:#fff;
  font-family:'Nunito',sans-serif;font-size:12px;font-weight:700;color:var(--choco);cursor:pointer;transition:all .2s;}
.ts-btn.on{background:var(--honey);border-color:var(--honey);color:#fff;}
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
.vat-row{display:flex;align-items:center;justify-content:space-between;background:var(--kraft);
  border-radius:10px;padding:11px 13px;margin-top:8px;}
`;

/* ─── DATA ──────────────────────────────────────────── */
const METRIC_DATA = [
  { icon:"💰", val:"KES 34,250", label:"Today's Sales", delta:"+12%", up:true, accent:"#FFB800", delay:0 },
  { icon:"📦", val:"47", label:"Orders Completed", delta:"+8%", up:true, accent:"#4ECDC4", delay:.07 },
  { icon:"🧾", val:"KES 728", label:"Avg Order Value", delta:"+5%", up:true, accent:"#FF9500", delay:.14 },
  { icon:"🎂", val:"32 orders", label:"Top: Black Forest", delta:"#1 today", up:true, accent:"#C41E3A", delay:.21 },
];

const LIVE_ORDERS = [
  { id:"HV-712", table:"Table #7", status:"ready", age:"2 min" },
  { id:"HV-713", table:"Table #2", status:"preparing", age:"5 min" },
  { id:"HV-714", table:"Table #9", status:"new", age:"1 min" },
  { id:"HV-710", table:"Table #3", status:"served", age:"12 min" },
];

const ACTIVITY = [
  { dot:"#4ECDC4", txt:<>Order <strong>#HV-712</strong> marked <strong>Ready</strong> by Kitchen — Table #7</>, time:"2m ago" },
  { dot:"#FFB800", txt:<>Njeri W. marked Order <strong>#HV-711</strong> as <strong>Served</strong></>, time:"5m ago" },
  { dot:"#FF9500", txt:<>Chef Alex accepted Order <strong>#HV-713</strong> — Est. 6 min</>, time:"7m ago" },
  { dot:"#FFB800", txt:<>New order <strong>#HV-714</strong> placed for Table #9 — KES 470</>, time:"9m ago" },
  { dot:"#4ECDC4", txt:<>Order <strong>#HV-710</strong> served by Kevin O.</>, time:"12m ago" },
  { dot:"#C41E3A", txt:<>M-Pesa payment <strong>confirmed</strong> for #HV-712 — KES 570</>, time:"14m ago" },
];

const ORDERS = [
  { id:"HV-712", table:"Table #7", items:"Black Forest, Carrot Cake, Soft Serve", total:570, status:"ready", payment:"paid" },
  { id:"HV-713", table:"Table #2", items:"Butter Croissant ×2, Masala Chai ×2", total:840, status:"preparing", payment:"paid" },
  { id:"HV-714", table:"Table #9", items:"Pain au Chocolat, Masala Chai", total:470, status:"new", payment:"pending" },
  { id:"HV-710", table:"Table #3", items:"Mango Soft Serve ×2, Lemon Drizzle", total:390, status:"served", payment:"paid" },
  { id:"HV-711", table:"Table #12", items:"Yogurt Parfait, Hot Chocolate", total:280, status:"served", payment:"paid" },
  { id:"HV-709", table:"Table #5", items:"Chocolate Fudge", total:500, status:"completed", payment:"paid" },
  { id:"HV-708", table:"Table #8", items:"Sourdough Loaf, Chai ×2", total:520, status:"completed", payment:"paid" },
];

const CATS = [
  { id:"all", icon:"🍽️", name:"All Items" },
  { id:"cakes", icon:"🎂", name:"Cakes" },
  { id:"breads", icon:"🍞", name:"Breads" },
  { id:"pastries", icon:"🥐", name:"Pastries" },
  { id:"drinks", icon:"☕", name:"Drinks" },
];

const MENU_ITEMS = [
  { id:"m1", cat:"cakes", emoji:"🎂", name:"Black Forest Slice", price:180, active:true, tags:["gf"], station:"Pastry" },
  { id:"m2", cat:"cakes", emoji:"🍋", name:"Lemon Drizzle", price:150, active:true, tags:["veg"], station:"Pastry" },
  { id:"m3", cat:"cakes", emoji:"🍫", name:"Chocolate Fudge", price:200, active:true, tags:[], station:"Pastry" },
  { id:"m4", cat:"cakes", emoji:"🥥", name:"Coconut Vegan", price:170, active:true, tags:["vegan","gf"], station:"Pastry" },
  { id:"m5", cat:"breads", emoji:"🍞", name:"Sourdough Loaf", price:280, active:true, tags:["veg"], station:"Bakery" },
  { id:"m6", cat:"breads", emoji:"🫓", name:"Chapati (12 pcs)", price:200, active:true, tags:["vegan"], station:"Bakery" },
  { id:"m7", cat:"breads", emoji:"🍩", name:"Mandazi (6 pcs)", price:150, active:false, tags:["vegan"], station:"Bakery" },
  { id:"m8", cat:"pastries", emoji:"🥐", name:"Butter Croissant", price:320, active:true, tags:[], station:"Pastry" },
  { id:"m9", cat:"pastries", emoji:"🌀", name:"Cinnamon Roll", price:290, active:true, tags:["veg"], station:"Pastry" },
  { id:"m10", cat:"drinks", emoji:"☕", name:"Hot Chocolate", price:120, active:true, tags:["veg"], station:"Drinks" },
  { id:"m11", cat:"drinks", emoji:"🍵", name:"Masala Chai", price:120, active:true, tags:["vegan","gf"], station:"Drinks" },
];

const STAFF = [
  { name:"Njeri W.", initial:"N", color:"#FFB800", role:"waiter", status:"active", shift:"10:00-18:00", orders:14, perf:88 },
  { name:"Kevin O.", initial:"K", color:"#4ECDC4", role:"waiter", status:"active", shift:"10:00-18:00", orders:11, perf:72 },
  { name:"Chef Alex", initial:"A", color:"#3D2817", role:"kitchen", status:"active", shift:"08:00-16:00", orders:47, perf:94 },
  { name:"Aisha M.", initial:"M", color:"#FF9500", role:"waiter", status:"break", shift:"12:00-20:00", orders:8, perf:81 },
  { name:"Mama Grace", initial:"G", color:"#C41E3A", role:"manager", status:"active", shift:"08:00-17:00", orders:0, perf:100 },
];

const HOURLY = [14,22,38,51,67,72,80,88,76,62,49,35];
const DAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
const TODAY_SALES = [4800,5200,4600,6100,7200,9800,7400];
const YEST_SALES  = [4200,4900,4100,5800,6400,8900,6200];

const TOP_ITEMS = [
  { emoji:"🎂", name:"Black Forest Slice", count:32, pct:100 },
  { emoji:"🥐", name:"Butter Croissant", count:28, pct:88 },
  { emoji:"🍨", name:"Mango Soft Serve", count:24, pct:75 },
  { emoji:"☕", name:"Masala Chai", count:21, pct:66 },
  { emoji:"🍫", name:"Chocolate Fudge", count:17, pct:53 },
];

/* ─── STATUS HELPERS ──────────────────────────────── */
function statusPill(s) {
  const m = { new:["ls-new","🆕 New"], preparing:["ls-prep","⏳ Preparing"], ready:["ls-ready","🟢 Ready"], served:["ls-served","✅ Served"], completed:["ls-served","✔ Done"] };
  const [cls,label] = m[s] || ["ls-served",s];
  return <span className={`ot-status ${cls}`}>{label}</span>;
}
function lowStatusPill(s) {
  const m = { new:["ls-new","🆕"], preparing:["ls-prep","⏳"], ready:["ls-ready","🟢 Ready"], served:["ls-served","✅"] };
  const [cls,label] = m[s] || ["ls-served",s];
  return <span className={`low-status ${cls}`}>{label}</span>;
}

/* ─── SCREENS ──────────────────────────────────────── */

function OverviewScreen() {
  return (
    <>
      <div className="sec-hdr">
        <div><div className="sec-title">Dashboard Overview</div><div className="sec-sub">Live snapshot of today's operations</div></div>
        <button className="ghost-btn">Export Report</button>
      </div>

      {/* METRICS */}
      <div className="metrics-grid">
        {METRIC_DATA.map((m,i) => (
          <div key={i} className="metric-card" style={{animationDelay:`${m.delay}s`}}>
            <div className="mc-accent" style={{background:m.accent}}/>
            <div className="mc-icon">{m.icon}</div>
            <div className={`mc-val${i===0?" shine":""}`}>{m.val}</div>
            <div className="mc-label">{m.label}</div>
            <div className={`mc-delta ${m.up?"delta-up":"delta-down"}`}>
              {m.up?"↑":"↓"} {m.delta}
            </div>
          </div>
        ))}
      </div>

      {/* TWO COL */}
      <div className="two-col">
        {/* LIVE ORDERS */}
        <div className="panel">
          <div className="panel-title">Live Orders <button className="panel-link">View All →</button></div>
          {LIVE_ORDERS.map((o,i) => (
            <div key={i} className="low-item">
              <div style={{flex:1}}>
                <div className="low-table">🪑 {o.table}</div>
                <div className="low-id">#{o.id}</div>
              </div>
              {lowStatusPill(o.status)}
              <div className="low-age">{o.age}</div>
            </div>
          ))}
        </div>

        {/* ACTIVITY FEED */}
        <div className="panel">
          <div className="panel-title">Recent Activity <button className="panel-link">See all →</button></div>
          {ACTIVITY.slice(0,5).map((a,i) => (
            <div key={i} className="af-item" style={{animationDelay:`${i*.05}s`}}>
              <div className="af-dot" style={{background:a.dot}}/>
              <div className="af-txt">{a.txt}</div>
              <div className="af-time">{a.time}</div>
            </div>
          ))}
        </div>
      </div>

      {/* PACE PANEL */}
      <div className="panel">
        <div className="panel-title">Kitchen Performance Today</div>
        <div style={{display:"flex",gap:20,flexWrap:"wrap"}}>
          {[["⏱️","Avg Prep Time","6.2 min","good"],["📊","On-Time Rate","94%","good"],["🔴","Stale Orders","2","warn"],["👨‍🍳","Active Queue","3 orders","good"]].map(([ic,lbl,val,mood],i)=>(
            <div key={i} style={{background:"var(--kraft)",borderRadius:10,padding:"12px 16px",flex:"1 1 130px"}}>
              <div style={{fontSize:22,marginBottom:4}}>{ic}</div>
              <div style={{fontSize:20,fontWeight:800,color:mood==="good"?"var(--mint)":mood==="warn"?"var(--amber)":"var(--jam)",fontFamily:"'Roboto Mono',monospace"}}>{val}</div>
              <div style={{fontSize:11,color:"var(--steel)",fontWeight:700,marginTop:2}}>{lbl}</div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function OrdersScreen() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const FILTERS = ["all","new","preparing","ready","served","completed"];
  const visible = ORDERS.filter(o => {
    const ms = filter === "all" || o.status === filter;
    const ss = !search || o.id.toLowerCase().includes(search.toLowerCase()) || o.table.toLowerCase().includes(search.toLowerCase());
    return ms && ss;
  });
  return (
    <>
      <div className="sec-hdr">
        <div><div className="sec-title">Orders Management</div><div className="sec-sub">{ORDERS.length} total orders today</div></div>
        <button className="cta-btn">+ New Override</button>
      </div>
      <div className="filter-row">
        {FILTERS.map(f => (
          <button key={f} className={`filter-pill${filter===f?" on":""}`} onClick={() => setFilter(f)}>
            {f.charAt(0).toUpperCase()+f.slice(1)} {f!=="all"?`(${ORDERS.filter(o=>o.status===f).length})`:""}
          </button>
        ))}
        <div className="search-wrap">
          <span>🔍</span>
          <input placeholder="Order # or table..." value={search} onChange={e=>setSearch(e.target.value)}/>
        </div>
      </div>
      <div className="orders-table">
        <div className="ot-head"><span>Order #</span><span>Table</span><span>Items</span><span>Total</span><span>Status</span><span>Actions</span></div>
        {visible.map((o,i) => (
          <div key={o.id} className="ot-row" style={{animationDelay:`${i*.04}s`}}>
            <span className="ot-id">#{o.id}</span>
            <span className="ot-table">🪑 {o.table}</span>
            <span className="ot-items">{o.items}</span>
            <span className="ot-amt">KES {o.total}</span>
            {statusPill(o.status)}
            <div className="ot-actions">
              <button className="ot-act-btn">Edit</button>
              <button className="ot-act-btn danger">Refund</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function MenuScreen() {
  const [cat, setCat] = useState("all");
  const [items, setItems] = useState(MENU_ITEMS);
  const [editing, setEditing] = useState(null);
  const [editForm, setEditForm] = useState({});

  const visible = cat === "all" ? items : items.filter(m => m.cat === cat);

  const openEdit = item => { setEditing(item); setEditForm({...item}); };
  const toggleItem = (id, e) => { e.stopPropagation(); setItems(prev => prev.map(m => m.id===id?{...m,active:!m.active}:m)); };
  const saveEdit = () => { setItems(prev => prev.map(m => m.id===editForm.id?{...editForm}:m)); setEditing(null); };

  const tagDef = [{id:"vegan",label:"🌱 Vegan"},{id:"veg",label:"🌿 Veg"},{id:"gf",label:"🌾❌ GF"}];
  const stations = ["Pastry","Bakery","Ice Cream","Drinks"];

  return (
    <>
      <div className="sec-hdr">
        <div><div className="sec-title">Menu Management</div><div className="sec-sub">{items.length} items across {CATS.length-1} categories</div></div>
        <button className="cta-btn">+ Add Item</button>
      </div>
      <div className="menu-layout">
        {/* CATEGORY SIDEBAR */}
        <div className="cat-sidebar">
          <div className="cat-side-title">Categories</div>
          {CATS.map(c => {
            const cnt = c.id === "all" ? items.length : items.filter(m=>m.cat===c.id).length;
            return (
              <button key={c.id} className={`cat-item${cat===c.id?" on":""}`} onClick={()=>setCat(c.id)}>
                <span className="cat-item-icon">{c.icon}</span>
                <span className="cat-item-name">{c.name}</span>
                <span className="cat-count">{cnt}</span>
              </button>
            );
          })}
        </div>

        {/* MENU GRID */}
        <div className="menu-grid">
          {visible.map((m,i) => (
            <div key={m.id} className="menu-card" style={{animationDelay:`${i*.05}s`,opacity:m.active?1:.55}}>
              <div className="mc-img">
                {m.emoji}
                <div className="mc-toggle">
                  <button className={`toggle-sw ${m.active?"on":"off"}`} onClick={e=>toggleItem(m.id,e)}>
                    <div className={`toggle-knob ${m.active?"on":"off"}`}/>
                  </button>
                </div>
              </div>
              <div className="mc-body">
                <div className="mc-name">{m.name}</div>
                <div className="mc-price">KES {m.price}</div>
                <div className="mc-tags">
                  {m.tags.includes("vegan") && <span className="dietary-tag dt-vegan">🌱 Vegan</span>}
                  {m.tags.includes("veg") && <span className="dietary-tag dt-veg">🌿 Veg</span>}
                  {m.tags.includes("gf") && <span className="dietary-tag dt-gf">🌾 GF</span>}
                  <span style={{fontSize:9,color:"var(--steel)",fontWeight:700}}>{m.station}</span>
                </div>
                <button className="mc-edit-btn" onClick={()=>openEdit(m)}>Edit Item ✏️</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* EDIT MODAL */}
      {editing && (
        <div className="modal-veil" onClick={()=>setEditing(null)}>
          <div className="modal-box" onClick={e=>e.stopPropagation()}>
            <div className="modal-hdr">
              <span className="modal-title">Edit: {editing.emoji} {editing.name}</span>
              <button className="modal-close" onClick={()=>setEditing(null)}>✕</button>
            </div>
            <div className="modal-body">
              <div className="field-row">
                <div className="field-group">
                  <div className="field-label">Item Name</div>
                  <input className="field-input" value={editForm.name||""} onChange={e=>setEditForm(p=>({...p,name:e.target.value}))}/>
                </div>
                <div className="field-group">
                  <div className="field-label">Price (KES)</div>
                  <input className="field-input" type="number" value={editForm.price||""} onChange={e=>setEditForm(p=>({...p,price:parseInt(e.target.value)||0}))}/>
                </div>
              </div>
              <div className="field-group">
                <div className="field-label">Description</div>
                <textarea className="field-input" rows={2} placeholder="Short description..."/>
              </div>
              <div className="field-group">
                <div className="field-label">Dietary Tags</div>
                <div className="tag-row">
                  {tagDef.map(t=>(
                    <button key={t.id} className={`tag-toggle${editForm.tags?.includes(t.id)?" on":""}`}
                      onClick={()=>setEditForm(p=>({...p,tags:p.tags?.includes(t.id)?p.tags.filter(x=>x!==t.id):[...(p.tags||[]),t.id]}))}>
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
              <div className="field-group">
                <div className="field-label">Kitchen Station</div>
                <div className="station-row">
                  {stations.map(s=>(
                    <button key={s} className={`station-tag${editForm.station===s?" on":""}`}
                      onClick={()=>setEditForm(p=>({...p,station:s}))}>{s}</button>
                  ))}
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="delete-btn">Delete Item</button>
              <button className="save-btn" onClick={saveEdit}>Save Changes ✓</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function StaffScreen() {
  return (
    <>
      <div className="sec-hdr">
        <div><div className="sec-title">Staff Management</div><div className="sec-sub">{STAFF.length} staff members · {STAFF.filter(s=>s.status==="active").length} active now</div></div>
        <button className="cta-btn">+ Add Staff</button>
      </div>
      <div className="staff-table">
        <div className="st-head"><span>Name</span><span>Role</span><span>Status</span><span>Shift</span><span>Orders</span><span>Performance</span></div>
        {STAFF.map((s,i) => (
          <div key={i} className="st-row" style={{animationDelay:`${i*.06}s`}}>
            <div className="st-name-cell">
              <div className="st-av" style={{background:s.color}}>{s.initial}</div>
              <span className="st-name">{s.name}</span>
            </div>
            <span className={`role-badge ${s.role==="waiter"?"rb-waiter":s.role==="kitchen"?"rb-kitchen":"rb-manager"}`}>
              {s.role==="waiter"?"🧑‍🍳 Waiter":s.role==="kitchen"?"👨‍🍳 Kitchen":"🌟 Manager"}
            </span>
            <div className="st-status">
              <div className="st-dot" style={{background:s.status==="active"?"#4CAF50":s.status==="break"?"#FF9500":"#ccc"}}/>
              <span style={{fontSize:12,fontWeight:700,color:"var(--choco)"}}>{s.status==="active"?"Active":s.status==="break"?"On Break":"Off"}</span>
            </div>
            <span className="st-shift">{s.shift}</span>
            <span className="st-count">{s.orders}</span>
            <div style={{display:"flex",alignItems:"center",gap:8}}>
              <div className="perf-bar"><div className="perf-fill" style={{width:`${s.perf}%`}}/></div>
              <span style={{fontSize:11,fontWeight:800,color:"var(--steel)",width:32}}>{s.perf}%</span>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

function ReportsScreen() {
  const maxSale = Math.max(...TODAY_SALES, ...YEST_SALES);
  return (
    <>
      <div className="sec-hdr">
        <div><div className="sec-title">Reports & Analytics</div><div className="sec-sub">Monday, April 20, 2026</div></div>
        <button className="ghost-btn">📥 Export CSV</button>
      </div>
      <div className="reports-grid">
        {/* SALES BAR CHART */}
        <div className="panel">
          <div className="panel-title">Sales This Week</div>
          <div style={{display:"flex",gap:4,alignItems:"flex-end",height:110,marginBottom:8}}>
            {DAYS.map((d,i) => {
              const t = (TODAY_SALES[i]/maxSale)*90;
              const y = (YEST_SALES[i]/maxSale)*90;
              return (
                <div key={d} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:3}}>
                  <div style={{display:"flex",gap:2,alignItems:"flex-end",width:"100%"}}>
                    <div style={{flex:1,height:`${t}px`,borderRadius:"3px 3px 0 0",background:"linear-gradient(180deg,var(--honey),var(--amber))",transition:"height .6s ease",animationDelay:`${i*.07}s`}}/>
                    <div style={{flex:1,height:`${y}px`,borderRadius:"3px 3px 0 0",background:"rgba(255,184,0,.25)",transition:"height .6s ease"}}/>
                  </div>
                  <span style={{fontSize:9,color:"var(--steel)",fontWeight:700}}>{d}</span>
                </div>
              );
            })}
          </div>
          <div style={{display:"flex",gap:14,marginTop:4}}>
            <div style={{display:"flex",alignItems:"center",gap:5}}><div style={{width:10,height:10,borderRadius:2,background:"var(--honey)"}}/><span style={{fontSize:11,color:"var(--steel)"}}>Today</span></div>
            <div style={{display:"flex",alignItems:"center",gap:5}}><div style={{width:10,height:10,borderRadius:2,background:"rgba(255,184,0,.3)"}}/><span style={{fontSize:11,color:"var(--steel)"}}>Yesterday</span></div>
          </div>
        </div>

        {/* TOP ITEMS */}
        <div className="panel">
          <div className="panel-title">Top Selling Items</div>
          {TOP_ITEMS.map((t,i) => (
            <div key={i} className="top-item-row" style={{animationDelay:`${i*.07}s`}}>
              <span className="top-rank">#{i+1}</span>
              <span className="top-emoji">{t.emoji}</span>
              <span className="top-name">{t.name}</span>
              <div className="top-bar-wrap">
                <div className="top-bar-fill" style={{"--w":`${t.pct}%`,width:`${t.pct}%`}}/>
              </div>
              <span className="top-count">{t.count}</span>
            </div>
          ))}
        </div>
      </div>

      {/* HOURLY HEATMAP */}
      <div className="panel" style={{marginBottom:16}}>
        <div className="panel-title">Peak Hours Heatmap (Today)</div>
        <div style={{display:"flex",alignItems:"center",gap:4,flexWrap:"nowrap",overflowX:"auto"}}>
          {HOURLY.map((v,i) => {
            const intensity = v / 100;
            const bg = `rgba(255,184,0,${0.1 + intensity * 0.9})`;
            const textCol = intensity > 0.5 ? "#fff" : "var(--choco)";
            return (
              <div key={i} style={{flex:"1 1 60px",minWidth:50,background:bg,borderRadius:8,padding:"10px 4px",
                textAlign:"center",animation:`heatIn .4s ${i*.04}s ease-out both`,opacity:0}}>
                <div style={{fontSize:13,fontWeight:900,color:textCol}}>{v}%</div>
                <div style={{fontSize:9,color:intensity>0.5?"rgba(255,255,255,.8)":"var(--steel)",fontWeight:700}}>{String(i+8).padStart(2,"0")}:00</div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}

function SettingsScreen() {
  const [selTable, setSelTable] = useState("7");
  return (
    <>
      <div className="sec-hdr">
        <div><div className="sec-title">Settings</div><div className="sec-sub">System configuration & integrations</div></div>
      </div>
      <div className="settings-grid">
        {/* QR GENERATOR */}
        <div className="settings-card">
          <div className="sc-title">📱 QR Generator</div>
          <div className="qr-preview">🍯</div>
          <div style={{fontSize:12,color:"var(--steel)",textAlign:"center",marginBottom:10}}>Table #{selTable} QR Code</div>
          <div className="field-label" style={{marginBottom:8}}>Select Table</div>
          <div className="table-select">
            {["2","3","5","7","9","12"].map(t=>(
              <button key={t} className={`ts-btn${selTable===t?" on":""}`} onClick={()=>setSelTable(t)}>Table {t}</button>
            ))}
          </div>
          <button className="cta-btn" style={{width:"100%",padding:"11px"}}>📥 Download QR Code</button>
          <button className="ghost-btn" style={{width:"100%",padding:"10px",marginTop:8}}>🖨️ Print All Tables</button>
        </div>

        {/* M-PESA */}
        <div className="settings-card">
          <div className="sc-title">💚 M-Pesa Daraja</div>
          <div className="mpesa-card">
            <div className="mc-title2">Safaricom Daraja API</div>
            <div className="mc-detail">Consumer Key: ••••••••••••XK9</div>
            <div className="mc-detail">Shortcode: 174379 · Lipa Na M-Pesa</div>
            <div className="mc-detail" style={{marginTop:4,opacity:.9}}>STK Push · B2C Payout · Status ✓</div>
          </div>
          <div className="setting-row">
            <div><div className="sr-label">STK Push</div><div className="sr-sub">Customer payment prompt</div></div>
            <span className="sr-badge srb-on">Active</span>
          </div>
          <div className="setting-row">
            <div><div className="sr-label">B2C Payout</div><div className="sr-sub">Vendor settlements</div></div>
            <span className="sr-badge srb-on">Active</span>
          </div>
          <div className="setting-row">
            <div><div className="sr-label">Callback URL</div></div>
            <span className="sr-val">hive.app/api/mpesa/cb</span>
          </div>
        </div>

        {/* TAX / KRA */}
        <div className="settings-card">
          <div className="sc-title">🧾 Tax & KRA eTIMS</div>
          <div className="setting-row">
            <div><div className="sr-label">VAT Rate</div><div className="sr-sub">Standard Kenyan VAT</div></div>
            <span className="sr-val" style={{fontWeight:800,color:"var(--honey)"}}>16%</span>
          </div>
          <div className="setting-row">
            <div><div className="sr-label">KRA eTIMS</div><div className="sr-sub">Digital tax invoicing</div></div>
            <span className="sr-badge srb-on">Connected</span>
          </div>
          <div className="setting-row">
            <div><div className="sr-label">PIN</div></div>
            <span className="sr-val">P••••••••L</span>
          </div>
          <div className="vat-row">
            <span style={{fontSize:12,fontWeight:700,color:"var(--choco)"}}>Today's VAT Collected</span>
            <span style={{fontSize:16,fontWeight:900,color:"var(--honey)",fontFamily:"'Roboto Mono',monospace"}}>KES 4,740</span>
          </div>
        </div>

        {/* SYSTEM */}
        <div className="settings-card">
          <div className="sc-title">⚙️ System</div>
          {[["Supabase Realtime","Live order sync","Active"],["Offline Queue","IndexedDB fallback","Active"],["Push Notifications","Waiter alerts","Active"],["Kitchen Sound Alerts","Chimes on new order","On"],["Auto-close Kitchen","End-of-day prompt","22:00"]].map(([l,s,v],i)=>(
            <div key={i} className="setting-row">
              <div><div className="sr-label">{l}</div><div className="sr-sub">{s}</div></div>
              <span className={`sr-badge ${v==="Active"||v==="On"?"srb-on":"srb-off"}`}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

/* ─── ROOT APP ──────────────────────────────────────── */
const NAV = [
  { id:"overview", icon:"📊", label:"Overview", badge:null, section:"Main" },
  { id:"orders", icon:"📦", label:"Orders", badge:3, section:"Main" },
  { id:"menu", icon:"🍽️", label:"Menu", badge:null, section:"Main" },
  { id:"staff", icon:"👥", label:"Staff", badge:null, section:"Operations" },
  { id:"reports", icon:"📈", label:"Reports", badge:null, section:"Operations" },
  { id:"settings", icon:"⚙️", label:"Settings", badge:null, section:"System" },
];

export default function App() {
  const [screen, setScreen] = useState("overview");
  const now = new Date().toLocaleTimeString("en-KE",{hour:"2-digit",minute:"2-digit"});
  const date = new Date().toLocaleDateString("en-KE",{weekday:"short",month:"short",day:"numeric"});

  const SCREEN_MAP = {
    overview: <OverviewScreen/>,
    orders: <OrdersScreen/>,
    menu: <MenuScreen/>,
    staff: <StaffScreen/>,
    reports: <ReportsScreen/>,
    settings: <SettingsScreen/>,
  };

  const sections = [...new Set(NAV.map(n=>n.section))];

  return (
    <>
      <style>{S}</style>
      <div className="app">
        <div className="hexbg"/>
        <div className="layout">
          {/* SIDEBAR */}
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
                  {NAV.filter(n=>n.section===sec).map(n => (
                    <button key={n.id} className={`nav-btn${screen===n.id?" on":""}`} onClick={()=>setScreen(n.id)}>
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
                <div>
                  <div className="sf-name">Mama Grace</div>
                  <div className="sf-role">🌟 Manager</div>
                </div>
              </div>
            </div>
          </div>

          {/* MAIN */}
          <div className="main">
            <div className="top-bar">
              <div>
                <div className="tb-title">{NAV.find(n=>n.id===screen)?.label}</div>
              </div>
              <div className="tb-spacer"/>
              <div className="tb-live">
                <div className="live-dot"/>
                <span style={{fontSize:11,fontWeight:700,color:"var(--mint)"}}>Live</span>
              </div>
              <span className="tb-date">{date} · {now}</span>
              <button className="tb-btn">🔔<div className="tb-badge">2</div></button>
              <button className="tb-btn">⚙️</button>
            </div>
            <div className="content" key={screen}>
              {SCREEN_MAP[screen]}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
