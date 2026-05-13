import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router";
import { trpc } from "@/providers/trpc";

const S = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,700;1,400&family=Nunito:wght@400;600;700;800;900&family=Roboto+Mono:wght@400;600&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{--honey:#FFB800;--amber:#FF9500;--mint:#4ECDC4;--jam:#C41E3A;--cream:#FFF9F0;--choco:#3D2817;--steel:#6B6B6B;--frost:#FFFFFF;--spring:cubic-bezier(.175,.885,.32,1.275);--momentum:cubic-bezier(.23,1,.32,1);}
@keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.03)}}
@keyframes bounceIn{0%{opacity:0;transform:translateY(22px)scale(.95)}60%{opacity:1;transform:translateY(-5px)scale(1.02)}100%{opacity:1;transform:translateY(0)scale(1)}}
@keyframes fadeIn{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}
@keyframes slideUp{from{transform:translateY(110%)}to{transform:translateY(0)}}
@keyframes slideDown{from{opacity:0;transform:translateY(-12px)}to{opacity:1;transform:translateY(0)}}
@keyframes toastIn{from{opacity:0;transform:translateY(-100%) scale(.95)}to{opacity:1;transform:translateY(0) scale(1)}}
@keyframes toastOut{from{opacity:1;transform:translateY(0) scale(1)}to{opacity:0;transform:translateY(-100%) scale(.95)}}
@keyframes glowPulse{0%,100%{box-shadow:0 0 0 0 rgba(255,184,0,0),0 4px 14px rgba(61,40,23,.1)}50%{box-shadow:0 0 28px rgba(255,184,0,.55),0 4px 14px rgba(61,40,23,.1)}}
@keyframes jamPulse{0%,100%{box-shadow:0 0 0 0 rgba(196,30,58,0),0 4px 14px rgba(61,40,23,.1)}50%{box-shadow:0 0 20px rgba(196,30,58,.45),0 4px 14px rgba(61,40,23,.1)}}
@keyframes shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-4px)}40%{transform:translateX(4px)}60%{transform:translateX(-4px)}80%{transform:translateX(4px)}}
@keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
@keyframes rippleOut{0%{transform:scale(0);opacity:.5}100%{transform:scale(6);opacity:0}}
@keyframes confettiUp{0%{transform:translateY(0)rotate(0deg)scale(1);opacity:1}100%{transform:translateY(-80px)rotate(540deg)scale(0);opacity:0}}
@keyframes holdFill{from{stroke-dashoffset:251}to{stroke-dashoffset:0}}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes pageIn{from{opacity:0;transform:translateX(30px)}to{opacity:1;transform:translateX(0)}}
@keyframes wag{0%,100%{transform:rotate(0)}25%{transform:rotate(-8deg)}75%{transform:rotate(8deg)}}
@keyframes countUp{from{transform:scale(1.4);opacity:0}to{transform:scale(1);opacity:1}}
html,body{height:100%;overflow:hidden;background:#1a0f07;font-family:'Nunito',sans-serif;}
.app{height:100vh;overflow:hidden;background:var(--cream);display:flex;flex-direction:column;position:relative;max-width:420px;margin:0 auto;box-shadow:0 0 60px rgba(0,0,0,.4);}
.hexbg{position:absolute;inset:0;pointer-events:none;z-index:0;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='54' height='46'%3E%3Cpath d='M27 2L52 15L52 31L27 44L2 31L2 15Z' fill='none' stroke='%23FFB800' stroke-width='.55' opacity='.07'/%3E%3C/svg%3E");background-size:54px 46px;}
.page{flex:1;overflow-y:auto;overflow-x:hidden;position:relative;z-index:1;scrollbar-width:none;}
.page::-webkit-scrollbar{display:none}

/* PIN SCREEN */
.pin-screen{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:40px 24px 32px;min-height:100%;}
.pin-logo{font-size:72px;animation:pulse 2.5s ease-in-out infinite;margin-bottom:4px;filter:drop-shadow(0 0 18px rgba(255,184,0,.45));}
.pin-title{font-family:'Cormorant Garamond',serif;font-size:26px;font-weight:700;color:var(--choco);margin-bottom:4px;}
.pin-subtitle{font-size:13px;color:var(--steel);margin-bottom:28px;}
.pin-dots{display:flex;gap:16px;margin-bottom:32px;}
.pin-dot{width:20px;height:20px;border-radius:50%;border:2.5px solid #ddd;transition:all .2s var(--spring);}
.pin-dot.filled{background:var(--honey);border-color:var(--honey);transform:scale(1.15);}
.pin-dot.shake{animation:shake .4s ease;}
.pin-hint{font-size:13px;color:var(--jam);margin-bottom:12px;min-height:20px;font-weight:700;}
.numpad{display:grid;grid-template-columns:repeat(3,1fr);gap:12px;width:300px;margin-bottom:28px;}
.num-btn{height:88px;border-radius:44px;border:none;background:#fff;color:var(--choco);font-family:'Nunito',sans-serif;font-size:28px;font-weight:700;cursor:pointer;box-shadow:0 3px 10px rgba(0,0,0,.06);transition:all .15s var(--spring);position:relative;overflow:hidden;}
.num-btn:active{transform:scale(.91);background:var(--honey);color:#fff;}
.num-btn.empty{background:transparent;box-shadow:none;pointer-events:none;}
.num-btn.del{font-size:22px;color:var(--steel);}
.shift-btn{width:100%;max-width:300px;height:56px;border-radius:28px;border:none;background:linear-gradient(135deg,var(--honey),#FF6B35);color:#fff;font-family:'Nunito',sans-serif;font-size:17px;font-weight:900;cursor:pointer;transition:all .2s;opacity:.35;pointer-events:none;box-shadow:0 4px 18px rgba(255,184,0,.3);}
.shift-btn.ready{opacity:1;pointer-events:auto;}
.shift-btn.ready:active{transform:scale(.96);}
.switch-txt{font-size:13px;color:var(--steel);margin-top:14px;cursor:pointer;text-decoration:underline;}
.waiter-select{display:flex;flex-direction:column;gap:8px;width:300px;margin-bottom:20px;animation:fadeIn .3s ease-out;}
.waiter-opt{padding:12px 16px;border-radius:14px;border:2px solid rgba(255,184,0,.2);background:#fff;font-family:'Nunito',sans-serif;font-size:14px;font-weight:700;cursor:pointer;color:var(--choco);transition:all .2s;display:flex;align-items:center;gap:10px;}
.waiter-opt:hover{border-color:var(--honey);background:rgba(255,184,0,.06);}
.waiter-opt.sel{border-color:var(--honey);background:rgba(255,184,0,.1);}

/* DASHBOARD HEADER */
.dash-header{background:#fff;padding:14px 18px 0;border-bottom:1px solid rgba(255,184,0,.15);position:sticky;top:0;z-index:40;flex-shrink:0;}
.dh-top{display:flex;align-items:center;gap:10px;padding-bottom:12px;}
.avatar{width:40px;height:40px;border-radius:50%;background:linear-gradient(135deg,var(--honey),var(--amber));display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:900;color:#fff;flex-shrink:0;}
.waiter-name{font-size:15px;font-weight:800;color:var(--choco);}
.waiter-status{font-size:12px;color:var(--steel);display:flex;align-items:center;gap:5px;}
.status-dot{width:7px;height:7px;border-radius:50%;background:#4CAF50;flex-shrink:0;}
.dh-actions{margin-left:auto;display:flex;align-items:center;gap:8px;}
.hdr-btn{background:none;border:none;width:38px;height:38px;border-radius:50%;cursor:pointer;font-size:18px;display:flex;align-items:center;justify-content:center;transition:background .2s;position:relative;}
.hdr-btn:hover{background:rgba(255,184,0,.1);}
.notif-badge{position:absolute;top:-1px;right:-1px;background:var(--jam);color:#fff;border-radius:50%;width:16px;height:16px;font-size:8.5px;font-weight:900;display:flex;align-items:center;justify-content:center;animation:countUp .3s var(--spring);}

/* TABS */
.tabs{display:flex;background:#F5F5F5;border-radius:22px;padding:4px;margin:0 18px 12px;}
.tab{flex:1;height:36px;border-radius:18px;border:none;background:transparent;cursor:pointer;font-family:'Nunito',sans-serif;font-size:12px;font-weight:700;color:var(--steel);transition:all .22s;white-space:nowrap;}
.tab.on{background:#fff;color:var(--choco);border:2px solid var(--honey);}

/* ORDER CARDS */
.orders-wrap{padding:16px 16px 80px;}
.ocard{background:#fff;border-radius:16px;border:2px solid transparent;margin-bottom:14px;overflow:hidden;box-shadow:0 4px 14px rgba(61,40,23,.08);transition:border-color .3s,box-shadow .3s;cursor:pointer;animation:fadeIn .35s ease-out both;}
.ocard.ready{border-color:var(--honey);animation:glowPulse 2s ease-in-out infinite;}
.ocard.stale{border-color:var(--jam)!important;animation:jamPulse 1.8s ease-in-out infinite!important;}
.oc-head{display:flex;align-items:center;justify-content:space-between;padding:14px 14px 8px;}
.oc-table{font-size:15px;font-weight:800;color:var(--choco);}
.oc-id{font-size:12px;color:var(--steel);font-family:'Roboto Mono',monospace;margin-top:1px;display:flex;align-items:center;gap:5px;}
.status-pill{padding:5px 11px;border-radius:14px;font-size:11px;font-weight:900;white-space:nowrap;letter-spacing:.3px;}
.sp-preparing{background:#FFF4E5;color:#FF9500;}
.sp-ready{background:#E5F9F7;color:#4ECDC4;}
.sp-served{background:#F0F0F0;color:var(--steel);}
.sp-stale{background:#FFE5E5;color:var(--jam);}
.oc-progress{height:4px;background:#F0F0F0;margin:0 14px 10px;border-radius:2px;overflow:hidden;}
.oc-prog-fill{height:100%;border-radius:2px;background:var(--honey);transition:width .6s ease;}
.oc-items{padding:0 14px 10px;}
.oc-item{font-size:13.5px;color:var(--choco);padding:3px 0;display:flex;align-items:flex-start;gap:6px;}
.oc-item-mod{font-size:12px;color:var(--steel);padding:0 0 3px 24px;}
.oc-footer{display:flex;justify-content:space-between;align-items:center;padding:8px 14px 12px;border-top:1px solid rgba(0,0,0,.05);}
.oc-payment{font-size:11px;padding:3px 9px;border-radius:8px;font-weight:700;}
.pay-paid{background:#E5F9F7;color:#4ECDC4;}
.pay-pending{background:#F5F5F5;color:var(--steel);}
.pay-failed{background:#FFE5E5;color:var(--jam);}
.oc-detail-btn{font-size:12.5px;font-weight:800;color:var(--honey);background:none;border:none;cursor:pointer;letter-spacing:.3px;}
.stale-badge{font-size:10px;color:var(--jam);font-weight:800;display:flex;align-items:center;gap:3px;animation:wag 1s ease-in-out infinite;}
.empty-state{text-align:center;padding:60px 20px;}
.es-icon{font-size:56px;display:block;margin-bottom:14px;}
.es-txt{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:20px;color:var(--choco);opacity:.6;}

/* DETAIL SHEET */
.sheet-veil{position:fixed;inset:0;background:rgba(61,40,23,.42);backdrop-filter:blur(6px);z-index:200;}
.detail-sheet{position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:420px;background:#fff;border-radius:28px 28px 0 0;z-index:201;max-height:88vh;overflow-y:auto;animation:slideUp .38s cubic-bezier(.34,1.3,.64,1);box-shadow:0 -8px 44px rgba(61,40,23,.18);}
.ds-handle{width:40px;height:4px;border-radius:2px;background:#E0E0E0;margin:12px auto 0;}
.ds-head{padding:16px 18px 12px;border-bottom:1px solid rgba(0,0,0,.07);}
.ds-table{font-size:17px;font-weight:800;color:var(--choco);}
.ds-id{font-size:13px;color:var(--steel);font-family:'Roboto Mono',monospace;margin-top:2px;}
.ds-ready-timer{font-size:14px;font-weight:800;color:var(--mint);margin-top:8px;display:flex;align-items:center;gap:6px;}
.ds-note{margin:14px 18px;background:#FFF9E6;border-radius:10px;padding:12px 14px;font-size:13.5px;font-style:italic;color:var(--choco);opacity:.8;border-left:3px solid var(--honey);}
.ds-section{font-size:11px;font-weight:900;color:var(--steel);letter-spacing:.8px;text-transform:uppercase;padding:14px 18px 8px;}
.ds-item{padding:10px 18px;display:flex;justify-content:space-between;align-items:flex-start;}
.ds-item-left{display:flex;gap:8px;flex:1;}
.ds-qty{font-size:13px;color:var(--steel);font-weight:700;min-width:20px;}
.ds-item-name{font-size:15px;font-weight:700;color:var(--choco);}
.ds-item-mod{font-size:12px;color:var(--steel);margin-top:2px;}
.ds-item-hot{font-size:10px;font-weight:800;color:var(--jam);background:#FFE5E5;padding:2px 7px;border-radius:6px;margin-top:3px;display:inline-block;}
.ds-price{font-size:14px;font-weight:700;color:var(--choco);}
.ds-divider{height:1px;background:#E0E0E0;margin:8px 18px;}
.ds-total{display:flex;justify-content:space-between;align-items:center;padding:12px 18px 16px;}
.ds-total-lbl{font-size:16px;font-weight:900;color:var(--choco);}
.ds-total-amt{font-size:24px;font-weight:900;background:linear-gradient(90deg,var(--honey),var(--amber));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
.ds-actions{padding:0 18px 28px;display:flex;flex-direction:column;gap:10px;}
.hold-btn-wrap{position:relative;height:60px;}
.hold-btn{width:100%;height:60px;border-radius:30px;border:none;cursor:pointer;background:linear-gradient(135deg,var(--honey),#FF6B35);color:#fff;font-family:'Nunito',sans-serif;font-size:15px;font-weight:900;position:relative;overflow:hidden;transition:transform .1s;}
.hold-btn:active{transform:scale(.98);}
.hold-btn.served{background:var(--mint)!important;}
.hold-svg{position:absolute;inset:0;pointer-events:none;}
.hold-ring{fill:none;stroke:rgba(255,255,255,.3);stroke-width:4;}
.hold-prog{fill:none;stroke:#fff;stroke-width:4;stroke-linecap:round;stroke-dasharray:251;stroke-dashoffset:251;transition:stroke-dashoffset .05s linear;transform:rotate(-90deg);transform-origin:50% 50%;}
.hold-hint{font-size:10px;color:var(--steel);text-align:center;margin-top:6px;}
.hold-confetti{position:absolute;inset:0;pointer-events:none;overflow:visible;}
.hcp{position:absolute;border-radius:2px;bottom:50%;animation:confettiUp .7s ease-out forwards;}
.issue-btn{width:100%;height:48px;border-radius:24px;background:transparent;border:1.5px solid var(--jam);color:var(--jam);font-family:'Nunito',sans-serif;font-size:14px;font-weight:800;cursor:pointer;transition:all .2s;}
.issue-btn:hover{background:rgba(196,30,58,.06);}

/* NOTIFICATIONS */
.notif-drop{position:absolute;top:68px;right:16px;left:16px;z-index:300;background:#fff;border-radius:18px;box-shadow:0 12px 44px rgba(61,40,23,.18);border:1px solid rgba(255,184,0,.18);overflow:hidden;animation:slideDown .28s var(--spring);}
.nd-head{display:flex;align-items:center;justify-content:space-between;padding:14px 16px 10px;border-bottom:1px solid rgba(0,0,0,.06);}
.nd-title{font-family:'Cormorant Garamond',serif;font-size:18px;font-weight:700;color:var(--choco);}
.nd-mark{font-size:12px;color:var(--honey);font-weight:800;background:none;border:none;cursor:pointer;}
.notif-item{padding:12px 16px;border-bottom:1px solid rgba(0,0,0,.04);display:flex;align-items:flex-start;gap:10px;cursor:pointer;transition:background .15s;}
.notif-item:hover{background:rgba(255,184,0,.04);}
.notif-item.unread{background:rgba(255,184,0,.04);}
.ni-dot{width:9px;height:9px;border-radius:50%;flex-shrink:0;margin-top:5px;}
.ni-body{flex:1;}
.ni-txt{font-size:13px;font-weight:700;color:var(--choco);line-height:1.4;}
.ni-time{font-size:11px;color:var(--steel);margin-top:2px;}

/* TOAST */
.toast{position:fixed;top:14px;left:50%;transform:translateX(-50%);width:90%;max-width:380px;z-index:500;background:rgba(61,40,23,.93);border-radius:28px;padding:0 16px;height:52px;display:flex;align-items:center;gap:10px;box-shadow:0 8px 28px rgba(61,40,23,.3);}
.toast.in{animation:toastIn .35s var(--spring);}
.toast.out{animation:toastOut .3s ease-in forwards;}
.toast-txt{flex:1;font-size:13.5px;color:#fff;font-weight:700;}
.toast-view{color:var(--honey);font-weight:900;font-size:13px;background:none;border:none;cursor:pointer;white-space:nowrap;}

/* SHIFT SUMMARY */
.sum-page{animation:pageIn .35s var(--momentum) both;}
.sum-header{display:flex;align-items:center;gap:10px;padding:16px 18px;border-bottom:1px solid rgba(255,184,0,.12);}
.sum-back{background:none;border:none;cursor:pointer;font-size:22px;color:var(--choco);}
.sum-title{font-family:'Cormorant Garamond',serif;font-size:22px;font-weight:700;color:var(--choco);}
.sum-card{background:#fff;border-radius:16px;margin:16px;padding:18px;box-shadow:0 4px 14px rgba(61,40,23,.08);}
.sum-waiter-row{display:flex;align-items:center;gap:12px;margin-bottom:14px;}
.sum-avatar{width:48px;height:48px;border-radius:50%;background:linear-gradient(135deg,var(--honey),var(--amber));display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:900;color:#fff;}
.sum-name{font-size:16px;font-weight:800;color:var(--choco);}
.sum-shift-time{font-size:12px;color:var(--steel);margin-top:2px;}
.sum-divider{height:1px;background:#F0F0F0;margin:14px 0;}
.sum-stats{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
.stat-box{background:var(--cream);border-radius:12px;padding:12px;}
.stat-val{font-family:'Cormorant Garamond',serif;font-size:28px;font-weight:700;color:var(--choco);}
.stat-shine{background:linear-gradient(90deg,var(--honey),var(--amber));-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;animation:shimmer 3s linear infinite;background-size:200% auto;}
.stat-lbl{font-size:11px;color:var(--steel);font-weight:700;margin-top:2px;}
.sum-top-item{margin-top:14px;padding:12px;background:rgba(255,184,0,.08);border-radius:10px;font-size:13px;font-weight:700;color:var(--choco);display:flex;align-items:center;gap:8px;}
.search-bar{margin:0 16px 14px;background:#F5F5F5;border-radius:22px;display:flex;align-items:center;gap:8px;padding:0 14px;height:44px;}
.search-bar input{flex:1;border:none;background:transparent;font-family:'Nunito',sans-serif;font-size:13px;color:var(--choco);outline:none;}
.search-bar input::placeholder{color:rgba(61,40,23,.35);}
.sum-sec{font-size:11px;font-weight:900;letter-spacing:.7px;text-transform:uppercase;color:var(--steel);padding:0 18px;margin-bottom:10px;}
.hist-card{background:#fff;border-radius:12px;margin:0 16px 8px;padding:12px 14px;display:flex;align-items:center;justify-content:space-between;box-shadow:0 2px 8px rgba(61,40,23,.06);animation:fadeIn .3s ease-out both;}
.hc-left{display:flex;flex-direction:column;gap:2px;}
.hc-table{font-size:14px;font-weight:800;color:var(--choco);}
.hc-id{font-size:11px;color:var(--steel);font-family:'Roboto Mono',monospace;}
.hc-right{display:flex;flex-direction:column;align-items:flex-end;gap:3px;}
.hc-amt{font-size:14px;font-weight:800;color:var(--choco);}
.hc-time{font-size:11px;color:var(--mint);font-weight:700;}
.end-btn{margin:20px 16px 0;height:56px;width:calc(100% - 32px);border-radius:28px;border:none;background:var(--choco);color:#fff;font-family:'Nunito',sans-serif;font-size:16px;font-weight:900;cursor:pointer;transition:all .2s;display:flex;align-items:center;justify-content:center;gap:8px;}
.end-btn:hover{background:#5a3a24;}
.end-btn:active{transform:scale(.97);}
.modal-veil{position:fixed;inset:0;background:rgba(61,40,23,.5);backdrop-filter:blur(8px);z-index:400;display:flex;align-items:center;justify-content:center;}
.modal-box{background:#fff;border-radius:24px;padding:28px 24px;width:88%;max-width:340px;animation:bounceIn .4s var(--spring);text-align:center;}
.modal-icon{font-size:56px;margin-bottom:12px;display:block;}
.modal-title{font-family:'Cormorant Garamond',serif;font-size:24px;font-weight:700;color:var(--choco);margin-bottom:6px;}
.modal-sub{font-size:13px;color:var(--steel);margin-bottom:20px;line-height:1.6;}
.modal-stat{font-size:15px;font-weight:800;color:var(--choco);margin-bottom:4px;}
.modal-divider{height:1px;background:#F0F0F0;margin:16px 0;}
.modal-yes{width:100%;height:52px;border-radius:26px;border:none;background:var(--choco);color:#fff;font-family:'Nunito',sans-serif;font-size:15px;font-weight:900;cursor:pointer;margin-bottom:10px;transition:all .2s;}
.modal-yes:hover{background:#5a3a24;}
.modal-cancel{width:100%;height:44px;border-radius:22px;border:1.5px solid #E0E0E0;background:transparent;color:var(--steel);font-family:'Nunito',sans-serif;font-size:14px;font-weight:700;cursor:pointer;}

/* ISSUE MODAL */
.issue-box{position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:420px;background:#fff;border-radius:28px 28px 0 0;z-index:500;padding:20px 20px 32px;animation:slideUp .35s var(--spring);}
.issue-title{font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:700;color:var(--choco);margin-bottom:16px;}
.issue-options{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px;}
.issue-opt{padding:14px;border-radius:14px;border:1.5px solid rgba(61,40,23,.15);background:#fff;font-family:'Nunito',sans-serif;font-size:13px;font-weight:700;color:var(--choco);cursor:pointer;transition:all .2s;text-align:center;}
.issue-opt:hover,.issue-opt.on{border-color:var(--jam);background:rgba(196,30,58,.04);color:var(--jam);}
.issue-notes{width:100%;border:1.5px solid rgba(61,40,23,.15);border-radius:12px;padding:12px;font-family:'Nunito',sans-serif;font-size:13px;color:var(--choco);outline:none;resize:none;margin-bottom:14px;}
.issue-submit{width:100%;height:50px;border-radius:25px;border:none;background:var(--jam);color:#fff;font-family:'Nunito',sans-serif;font-size:14px;font-weight:900;cursor:pointer;}

/* NAV */
.nav{position:fixed;bottom:0;left:0;right:0;display:flex;background:#fff;border-top:2px solid rgba(255,184,0,.2);padding:8px 0;z-index:30;}
.nav button{flex:1;background:none;border:none;padding:8px;font-size:11px;font-weight:700;cursor:pointer;}
`;

const CC = ["#FFB800","#FF9500","#4ECDC4","#FF6B35","#FFB800","#C41E3A"];

/* ─── HELPERS ─────────────────────────────────────── */
function readyForStr(ms: number) {
  const m = Math.floor((Date.now() - ms) / 60000);
  return `Ready for ${m < 1 ? "< 1" : m} min`;
}
function getStaleLevel(order: any) {
  if (!order.readyAt) return 0;
  const m = (Date.now() - order.readyAt) / 60000;
  if (m >= 10) return 3;
  if (m >= 5) return 2;
  return 1;
}
function getProgress(order: any) {
  if (order.status === "served" || order.status === "completed") return 100;
  if (order.status === "ready") return 100;
  return 45;
}

/* ─── CONFETTI ────────────────────────────────────── */
function Confetti({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <div className="hold-confetti">
      {CC.map((c, i) => (
        <div key={i} className="hcp" style={{ background: c, left: `${10 + i * 15}%`, animationDelay: `${i * .05}s`, width: i % 2 === 0 ? 8 : 5, height: i % 2 === 0 ? 8 : 12 }} />
      ))}
    </div>
  );
}

/* ─── TOAST ───────────────────────────────────────── */
function Toast({ toast, onAction }: { toast: any; onAction: (id: string) => void }) {
  const [phase, setPhase] = useState("in");
  useEffect(() => { const t = setTimeout(() => setPhase("out"), 4500); return () => clearTimeout(t); }, []);
  return (
    <div className={`toast ${phase}`}>
      <span>🔔</span>
      <span className="toast-txt">{toast.text}</span>
      <button className="toast-view" onClick={() => { onAction(toast.orderId); setPhase("out"); }}>VIEW</button>
    </div>
  );
}

/* ─── PIN SCREEN ──────────────────────────────────── */
function PinScreen({ staffList, onLogin }: { staffList: any[]; onLogin: (w: any) => void }) {
  const [selectedStaff, setSelectedStaff] = useState<string | null>(null);
  const [pin, setPin] = useState("");
  const [hint, setHint] = useState("");
  const [shake, setShake] = useState(false);
  const [switching, setSwitching] = useState(false);
  const [attempts, setAttempts] = useState(0);

  const loginMut = trpc.waiter.login.useMutation({
    onSuccess: (data) => { onLogin(data.staff); },
    onError: (_err) => {
      const a = attempts + 1;
      setAttempts(a);
      setShake(true);
      setHint(`Incorrect PIN (${5 - a} left)`);
      setTimeout(() => { setShake(false); setPin(""); }, 500);
    },
  });

  const press = (d: string) => {
    if (pin.length >= 4) return;
    const next = pin + d;
    setPin(next);
    setHint("");
    if (next.length === 4) {
      if (!selectedStaff) { setHint("Select a staff member first"); setPin(""); return; }
      setTimeout(() => {
        const staff = staffList.find(s => s.id === selectedStaff);
        if (staff) loginMut.mutate({ staffId: selectedStaff, pin: next });
      }, 180);
    }
  };
  const del = () => setPin(p => p.slice(0, -1));

  const KEYS = ["1","2","3","4","5","6","7","8","9","","0","⌫"];

  return (
    <div className="pin-screen">
      <div className="pin-logo">🍯</div>
      <div className="pin-title">Hive Service</div>
      <div className="pin-subtitle">Staff Portal — Enter PIN to start shift</div>

      {switching && (
        <div className="waiter-select">
          {staffList.map(w => (
            <div key={w.id} className={`waiter-opt${selectedStaff === w.id ? " sel" : ""}`}
              onClick={() => { setSelectedStaff(w.id); setSwitching(false); setPin(""); setHint(""); }}>
              <div className="avatar" style={{ width: 32, height: 32, fontSize: 13, background: w.avatarColor || "linear-gradient(135deg,var(--honey),var(--amber))" }}>{w.avatarInitial || w.name?.[0]}</div>
              <div>
                <div style={{ fontWeight: 800 }}>{w.fullName}</div>
                <div style={{ fontSize: 11, opacity: .6 }}>{w.role}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="pin-dots">
        {[0, 1, 2, 3].map(i => (
          <div key={i} className={`pin-dot${i < pin.length ? " filled" : ""}${shake ? " shake" : ""}`} />
        ))}
      </div>
      <div className="pin-hint">{hint || (loginMut.isPending ? "Verifying..." : "")}</div>

      <div className="numpad">
        {KEYS.map((k, i) => (
          <button key={i} className={`num-btn${k === "" ? " empty" : ""}${k === "⌫" ? " del" : ""}`}
            onClick={() => k === "⌫" ? del() : k !== "" && press(k)}>
            {k}
          </button>
        ))}
      </div>

      <button className={`shift-btn${pin.length === 4 ? " ready" : ""}`} onClick={() => {
        if (pin.length === 4 && selectedStaff) loginMut.mutate({ staffId: selectedStaff, pin });
      }}>
        {loginMut.isPending ? "Verifying..." : "Start Shift →"}
      </button>
      <span className="switch-txt" onClick={() => { setSwitching(p => !p); setPin(""); }}>
        {selectedStaff ? `Not ${staffList.find(s => s.id === selectedStaff)?.fullName?.split(" ")[0]}? Switch` : "Select Staff Member"}
      </span>
    </div>
  );
}

/* ─── ORDER CARD ──────────────────────────────────── */
function OrderCard({ order, onClick }: { order: any; onClick: () => void }) {
  const stale = order.status === "ready" && getStaleLevel(order) >= 3;
  const isReady = order.status === "ready";
  let cls = "ocard";
  if (stale) cls += " stale";
  else if (isReady) cls += " ready";

  const statusLabel = stale ? "⚠️ STALE" : order.status?.toUpperCase();
  const statusCls = stale ? "sp-stale" : `sp-${order.status}`;
  const statusIcon = { preparing: "⏳", ready: "🟢", served: "✅", completed: "✅" }[order.status as string] || "⚠️";

  const items = order.items || [];
  const firstItem = items[0];
  const itemNames = items.map((it: any) => it.menuItemId || it.name).join(", ");

  return (
    <div className={cls} onClick={onClick}>
      <div className="oc-head">
        <div>
          <div className="oc-table">Order #{order.orderNumber || order.id?.slice(-3)}</div>
          <div className="oc-id">
            <span>#{order.id}</span>
            {stale && <span className="stale-badge">⚠️ Overdue!</span>}
          </div>
        </div>
        <div style={{ textAlign: "right" }}>
          <span className={`status-pill ${statusCls}`}>{statusIcon} {statusLabel}</span>
          <div style={{ fontSize: 11, color: "var(--steel)", marginTop: 4 }}>{items.length} items · KES {order.total}</div>
        </div>
      </div>
      <div className="oc-progress">
        <div className="oc-prog-fill" style={{ width: `${getProgress(order)}%`, background: stale ? "var(--jam)" : "var(--honey)" }} />
      </div>
      <div className="oc-items">
        {firstItem && (
          <div className="oc-item">
            <span>🍽️</span>
            <span>{items.length > 1 ? `${itemNames.substring(0, 40)}...` : itemNames}</span>
          </div>
        )}
      </div>
      <div className="oc-footer">
        <span className={`oc-payment ${order.paymentStatus === "paid" ? "pay-paid" : order.paymentStatus === "failed" ? "pay-failed" : "pay-pending"}`}>
          {order.paymentStatus === "paid" ? "✅ Paid" : order.paymentStatus === "failed" ? "❌ Failed" : "⏳ Pending"}
        </span>
        <button className="oc-detail-btn" onClick={e => { e.stopPropagation(); onClick(); }}>VIEW DETAILS →</button>
      </div>
    </div>
  );
}

/* ─── DETAIL SHEET ────────────────────────────────── */
function DetailSheet({ order, onClose, onServed, now }: { order: any; onClose: () => void; onServed: (id: string) => void; now: number }) {
  const [holdProgress, setHoldProgress] = useState(0);
  const [holding, setHolding] = useState(false);
  const [served, setServed] = useState(false);
  const [conf, setConf] = useState(false);
  const [issueOpen, setIssueOpen] = useState(false);
  const [issueSelected, setIssueSelected] = useState("");
  const holdRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const HOLD_MS = 2000;
  const CIRCUMFERENCE = 251;

  const startHold = () => {
    if (served) return;
    setHolding(true);
    const start = Date.now();
    holdRef.current = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(elapsed / HOLD_MS, 1);
      setHoldProgress(pct);
      if (pct >= 1) {
        if (holdRef.current) clearInterval(holdRef.current);
        setHolding(false);
        setServed(true);
        setConf(true);
        setTimeout(() => { setConf(false); onServed(order.id); }, 1400);
      }
    }, 30);
  };

  const endHold = () => {
    if (holdRef.current) clearInterval(holdRef.current);
    if (!served) { setHolding(false); setHoldProgress(0); }
  };

  const strokeOffset = CIRCUMFERENCE - (holdProgress * CIRCUMFERENCE);
  const readyMin = order.readyAt ? Math.floor((now - order.readyAt) / 60000) : 0;

  const items = order.items || [];

  return (
    <>
      <div className="sheet-veil" onClick={onClose} />
      <div className="detail-sheet">
        <div className="ds-handle" />
        <div className="ds-head">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
            <div>
              <div className="ds-table">Order #{order.orderNumber || order.id?.slice(-3)}</div>
              <div className="ds-id">#{order.id}</div>
            </div>
            <span className={`status-pill ${order.status === "ready" ? "sp-ready" : "sp-preparing"}`}>
              {order.status === "ready" ? "🟢 Ready" : "⏳ Preparing"}
            </span>
          </div>
          {order.status === "ready" && (
            <div className="ds-ready-timer">
              🟢 {readyForStr(order.readyAt)} — {readyMin >= 10 ? "⚠️ Hurry!" : "Good to go"}
            </div>
          )}
        </div>

        {order.customerNote ? <div className="ds-note">💬 "{order.customerNote}"</div> : null}

        <div className="ds-section">Order Items</div>
        <div className="ds-divider" />

        {items.map((it: any, i: number) => (
          <div key={i} className="ds-item">
            <div className="ds-item-left">
              <span className="ds-qty">{it.quantity || 1}x</span>
              <div>
                <div className="ds-item-name">🍽️ {it.menuItemId || it.name}</div>
                {it.modifiers?.length > 0 && <div className="ds-item-mod">+ {it.modifiers.map((m: any) => m.modifierName || m).join(", ")}</div>}
              </div>
            </div>
            <span className="ds-price">KES {it.unitPrice}</span>
          </div>
        ))}

        <div className="ds-divider" />
        <div className="ds-total">
          <span className="ds-total-lbl">TOTAL</span>
          <span className="ds-total-amt">KES {order.total}</span>
        </div>

        <div className="ds-actions">
          <div className="hold-btn-wrap">
            <button className={`hold-btn${served ? " served" : ""}`}
              onMouseDown={startHold} onMouseUp={endHold} onMouseLeave={endHold}
              onTouchStart={startHold} onTouchEnd={endHold} style={{ userSelect: "none" }}>
              <svg className="hold-svg" viewBox="0 0 180 60">
                <rect className="hold-ring" x="2" y="2" width="176" height="56" rx="28" ry="28" />
                <rect className="hold-prog" x="2" y="2" width="176" height="56" rx="28" ry="28"
                  style={{ strokeDashoffset: strokeOffset, strokeDasharray: CIRCUMFERENCE }} />
              </svg>
              {served ? "✅  Served! Asante!" : holding ? "Holding…" : "HOLD TO SERVE ✋"}
              <Confetti show={conf} />
            </button>
          </div>
          <div className="hold-hint">Hold the button for 2 seconds to confirm delivery</div>
          <button className="issue-btn" onClick={() => setIssueOpen(true)}>⚠️ Report Issue</button>
        </div>
      </div>

      {issueOpen && (
        <>
          <div className="sheet-veil" onClick={() => setIssueOpen(false)} />
          <div className="issue-box">
            <div className="ds-handle" style={{ marginBottom: 14 }} />
            <div className="issue-title">Ripoti Tatizo / Report Issue</div>
            <div className="issue-options">
              {["Wrong Item", "Missing Item", "Spill / Damage", "Customer Left", "Cold Food", "Other"].map(opt => (
                <div key={opt} className={`issue-opt${issueSelected === opt ? " on" : ""}`}
                  onClick={() => setIssueSelected(opt)}>{opt}</div>
              ))}
            </div>
            <textarea className="issue-notes" rows={3} placeholder="Additional notes (optional)…" />
            <button className="issue-submit" onClick={() => setIssueOpen(false)}>Submit Report</button>
          </div>
        </>
      )}
    </>
  );
}

/* ─── NOTIFICATION CENTRE ─────────────────────────── */
function NotifCentre({ notifs, onClose, onSelect }: { notifs: any[]; onClose: () => void; onSelect: (id: string) => void }) {
  return (
    <>
      <div style={{ position: "fixed", inset: 0, zIndex: 299 }} onClick={onClose} />
      <div className="notif-drop">
        <div className="nd-head">
          <span className="nd-title">Notifications 🔔</span>
          <button className="nd-mark" onClick={onClose}>Mark all read</button>
        </div>
        {notifs.map((n, i) => (
          <div key={i} className={`notif-item${n.unread ? " unread" : ""}`}
            onClick={() => { onSelect(n.orderId); onClose(); }}>
            <div className="ni-dot" style={{ background: n.color }} />
            <div className="ni-body">
              <div className="ni-txt">{n.text}</div>
              <div className="ni-time">{n.time}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

/* ─── SHIFT SUMMARY ───────────────────────────────── */
function ShiftSummary({ waiter, orders, onBack }: { waiter: any; orders: any[]; onBack: () => void }) {
  const [endModal, setEndModal] = useState(false);

  const served = orders.filter(o => o.status === "served" || o.status === "completed");
  const totalSales = served.reduce((s, o) => s + (o.total || 0), 0);

  return (
    <div className="sum-page">
      <div className="hexbg" />
      <div className="page">
        <div className="sum-header">
          <button className="sum-back" onClick={onBack}>←</button>
          <div className="sum-title">Shift Summary</div>
        </div>
        <div className="sum-card">
          <div className="sum-waiter-row">
            <div className="sum-avatar" style={{ background: waiter?.avatarColor || "linear-gradient(135deg,var(--honey),var(--amber))" }}>{waiter?.avatarInitial || "?"}</div>
            <div>
              <div className="sum-name">{waiter?.fullName || "Waiter"}</div>
              <div className="sum-shift-time">Shift: Active now</div>
            </div>
          </div>
          <div className="sum-divider" />
          <div className="sum-stats">
            <div className="stat-box">
              <div className="stat-val" style={{ color: "var(--mint)" }}>{served.length}</div>
              <div className="stat-lbl">Orders Served</div>
            </div>
            <div className="stat-box">
              <div className="stat-val stat-shine">KES {totalSales.toLocaleString()}</div>
              <div className="stat-lbl">Total Sales</div>
            </div>
            <div className="stat-box">
              <div className="stat-val">KES {served.length ? Math.round(totalSales / served.length) : 0}</div>
              <div className="stat-lbl">Avg per Order</div>
            </div>
            <div className="stat-box">
              <div className="stat-val" style={{ color: "var(--honey)" }}>96%</div>
              <div className="stat-lbl">On-Time Rate</div>
            </div>
          </div>
        </div>
        <button className="end-btn" onClick={() => setEndModal(true)}>🔴 End Shift</button>
        <div style={{ height: 40 }} />
      </div>
      {endModal && (
        <div className="modal-veil" onClick={() => setEndModal(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <span className="modal-icon">🍯</span>
            <div className="modal-title">End your shift, {waiter?.fullName?.split(" ")[0] || "Waiter"}?</div>
            <div className="modal-sub">Make sure all active orders have been served before ending.</div>
            <div className="modal-stat">Orders Served: {served.length}</div>
            <div className="modal-stat">Total Sales: KES {totalSales.toLocaleString()}</div>
            <div className="modal-divider" />
            <button className="modal-yes" onClick={() => { setEndModal(false); onBack(); }}>✅ Yes, End Shift</button>
            <button className="modal-cancel" onClick={() => setEndModal(false)}>Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── ROOT ────────────────────────────────────────── */
export default function WaiterApp() {
  const [screen, setScreen] = useState<"pin" | "dash" | "summary">("pin");
  const [waiter, setWaiter] = useState<any>(null);
  const [detail, setDetail] = useState<any>(null);
  const [notifOpen, setNotifOpen] = useState(false);
  const [tab, setTab] = useState("all");
  const [toasts, setToasts] = useState<any[]>([]);
  const [token, setToken] = useState(localStorage.getItem("waiter_token"));
  const navigate = useNavigate();

  const { data: staffList } = trpc.waiter.list.useQuery();

  const loginMut = trpc.waiter.login.useMutation({
    onSuccess: (data) => {
      localStorage.setItem("waiter_token", data.token);
      setToken(data.token);
      setWaiter(data.staff);
      setScreen("dash");
    },
  });

  // loginMut is used in PinScreen child component via handleLogin
  loginMut;

  const { data: me } = trpc.waiter.me.useQuery(
    { token: token! },
    { enabled: !!token, refetchInterval: 30000 }
  );

  const { data: activeOrders } = trpc.waiter.activeOrders.useQuery(undefined, {
    enabled: !!token, refetchInterval: 5000,
  });

  const serveMut = trpc.waiter.serveOrder.useMutation({
    onSuccess: () => {
      setDetail(null);
      setToasts(p => [...p, { id: Date.now(), text: "Order marked as served!", orderId: "" }]);
      setTimeout(() => setToasts(p => p.slice(1)), 5500);
    },
  });

  const logoutMut = trpc.waiter.logout.useMutation({
    onSuccess: () => {
      localStorage.removeItem("waiter_token");
      setToken(null);
      setWaiter(null);
      setScreen("pin");
    },
  });

  const handleLogin = (w: any) => { setWaiter(w); setScreen("dash"); };

  const handleServed = (orderId: string) => {
    if (!me?.id) return;
    serveMut.mutate({ orderId, staffId: me.id });
  };

  const handleLogout = () => {
    if (token) logoutMut.mutate({ token });
    else { setToken(null); setWaiter(null); setScreen("pin"); }
  };

  const orders = activeOrders || [];
  const TABS = [{ id: "all", label: "All" }, { id: "preparing", label: "Prep" }, { id: "ready", label: "Ready" }, { id: "served", label: "Served" }];

  const counts = {
    preparing: orders.filter((o: any) => o.status === "preparing").length,
    ready: orders.filter((o: any) => o.status === "ready").length,
    served: orders.filter((o: any) => o.status === "served" || o.status === "completed").length,
  };

  const visible = tab === "all" ? orders : orders.filter((o: any) => o.status === tab || (tab === "served" && o.status === "completed"));

  const notifs = [
    { text: "Order is ready for pickup!", time: "2 min ago", color: "#4ECDC4", unread: true, orderId: orders.find((o: any) => o.status === "ready")?.id || "" },
    { text: "Kitchen accepted new order", time: "5 min ago", color: "#FFB800", unread: false, orderId: "" },
  ];

  const displayWaiter = me || waiter;

  return (
    <>
      <style>{S}</style>
      <div className="app">
        {screen === "pin" && (
          <div className="page" style={{ background: "var(--cream)" }}>
            <PinScreen staffList={staffList || []} onLogin={handleLogin} />
          </div>
        )}
        {screen === "dash" && displayWaiter && (
          <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
            <div className="hexbg" />
            {toasts.map((t) => <Toast key={t.id} toast={t} onAction={() => {}} />)}
            <div className="dash-header">
              <div className="dh-top">
                <div className="avatar" style={{ background: displayWaiter?.avatarColor }}>{displayWaiter?.avatarInitial}</div>
                <div>
                  <div className="waiter-name">{displayWaiter?.fullName || displayWaiter?.name}</div>
                  <div className="waiter-status"><span className="status-dot" />{displayWaiter?.role}</div>
                </div>
                <div className="dh-actions">
                  <button className="hdr-btn" onClick={() => setNotifOpen(p => !p)}>🔔{notifs.filter(n => n.unread).length > 0 && <div className="notif-badge">{notifs.filter(n => n.unread).length}</div>}</button>
                  <button className="hdr-btn" onClick={() => setScreen("summary")} title="Shift Summary">📊</button>
                  <button className="hdr-btn" onClick={handleLogout} title="Logout">⋮</button>
                </div>
              </div>
              <div className="tabs">
                {TABS.map(t => (
                  <button key={t.id} className={`tab${tab === t.id ? " on" : ""}`} onClick={() => setTab(t.id)}>
                    {t.label}{t.id !== "all" && counts[t.id as keyof typeof counts] > 0 ? ` (${counts[t.id as keyof typeof counts]})` : ""}
                  </button>
                ))}
              </div>
            </div>
            <div className="page">
              <div className="orders-wrap">
                {visible.length === 0 ? (
                  <div className="empty-state">
                    <span className="es-icon">{tab === "served" ? "✅" : "🍽️"}</span>
                    <div className="es-txt">{tab === "served" ? "No served orders yet" : tab === "ready" ? "No orders ready yet" : tab === "preparing" ? "No orders preparing" : "No active orders"}</div>
                  </div>
                ) : visible.map((o: any) => (
                  <OrderCard key={o.id} order={o} onClick={() => setDetail(o)} />
                ))}
              </div>
            </div>
            {notifOpen && <NotifCentre notifs={notifs} onClose={() => setNotifOpen(false)} onSelect={(id) => { if (id) setDetail(orders.find((o: any) => o.id === id)); }} />}
            {detail && <DetailSheet order={detail} now={Date.now()} onClose={() => setDetail(null)} onServed={handleServed} />}
            <div className="nav">
              <button onClick={() => navigate("/")} style={{ color: "var(--steel)" }}>🏠 Customer</button>
              <button onClick={() => navigate("/kds")} style={{ color: "var(--steel)" }}>👨‍🍳 Kitchen</button>
              <button onClick={() => navigate("/manager")} style={{ color: "var(--steel)" }}>📊 Manager</button>
            </div>
          </div>
        )}
        {screen === "summary" && displayWaiter && (
          <ShiftSummary waiter={displayWaiter} orders={orders} onBack={() => setScreen("dash")} />
        )}
      </div>
    </>
  );
}
