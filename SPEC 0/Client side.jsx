
import { useState, useEffect, useRef, useCallback } from "react";

/* ─── STYLES ────────────────────────────────────────── */
const S = `
@import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,700;1,400&family=Nunito:wght@400;600;700;800;900&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
:root{--honey:#FFB800;--amber:#FF9500;--cream:#FFF9F0;--choco:#3D2817;--jam:#C41E3A;--mint:#4ECDC4;}

@keyframes bounceIn{0%{opacity:0;transform:translateY(26px)scale(.95)}60%{opacity:1;transform:translateY(-6px)scale(1.02)}100%{opacity:1;transform:translateY(0)scale(1)}}
@keyframes fadeIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
@keyframes slideUp{from{transform:translateY(110%)}to{transform:translateY(0)}}
@keyframes pageIn{from{opacity:0;transform:translateX(40px)}to{opacity:1;transform:translateX(0)}}
@keyframes glowPulse{0%,100%{box-shadow:0 0 22px rgba(255,184,0,.28)}50%{box-shadow:0 0 44px rgba(255,184,0,.58)}}
@keyframes floatBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
@keyframes pedestalSpin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
@keyframes pulseGold{0%{box-shadow:0 0 0 0 rgba(255,184,0,.78)}70%{box-shadow:0 0 0 10px rgba(255,184,0,0)}100%{box-shadow:0 0 0 0 rgba(255,184,0,0)}}
@keyframes breathe{0%,100%{border-color:rgba(255,184,0,.22)}50%{border-color:var(--honey)}}
@keyframes shimmer{0%{background-position:-200% center}100%{background-position:200% center}}
@keyframes confettiUp{0%{transform:translateY(0)rotate(0)scale(1);opacity:1}100%{transform:translateY(-70px)rotate(540deg)scale(0);opacity:0}}
@keyframes cartPop{0%{transform:scale(1)}40%{transform:scale(1.5)rotate(-9deg)}70%{transform:scale(.88)}100%{transform:scale(1)}}
@keyframes rippleOut{0%{transform:scale(0);opacity:.5}100%{transform:scale(5);opacity:0}}
@keyframes chevWobble{0%,85%,100%{transform:rotate(0)}90%{transform:rotate(-5deg)}95%{transform:rotate(5deg)}}
@keyframes filterDrop{from{opacity:0;transform:translateY(-12px)scale(.97)}to{opacity:1;transform:translateY(0)scale(1)}}
@keyframes handlePulse{0%,100%{opacity:.18}50%{opacity:.42}}
@keyframes badgeSlide{from{transform:translateX(30px);opacity:0}to{transform:translateX(0);opacity:1}}

html,body{height:100%;overflow:hidden;background:var(--cream);}
.root{font-family:'Nunito',sans-serif;background:var(--cream);height:100vh;overflow:hidden;position:relative;}

/* hexbg */
.hexbg{position:fixed;inset:0;pointer-events:none;z-index:0;
  background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='54' height='46'%3E%3Cpath d='M27 2L52 15L52 31L27 44L2 31L2 15Z' fill='none' stroke='%23FFB800' stroke-width='.55' opacity='.12'/%3E%3C/svg%3E");
  background-size:54px 46px;}

/* scroll container */
.scroll{overflow-y:auto;height:100vh;position:relative;z-index:1;scrollbar-width:thin;scrollbar-color:rgba(255,184,0,.3) transparent;}
.scroll::-webkit-scrollbar{width:4px}
.scroll::-webkit-scrollbar-thumb{background:rgba(255,184,0,.3);border-radius:2px}

/* page wrappers */
.home-wrap{padding:0 14px 100px;max-width:460px;margin:0 auto;}
.shop-wrap{padding:0 0 100px;max-width:460px;margin:0 auto;animation:pageIn .35s cubic-bezier(.22,1,.36,1) both;}

/* ── TOP BAR ── */
.topbar{
  position:sticky;top:10px;
  width:92%;max-width:440px;margin:0 auto 20px;
  background:rgba(255,255,255,.97);backdrop-filter:blur(20px);
  border-radius:50px;border:1px solid rgba(255,184,0,.22);
  box-shadow:0 6px 28px rgba(61,40,23,.12);
  padding:10px 14px;display:flex;align-items:center;gap:8px;z-index:50;
}
.topbar.home-bar{animation:bounceIn .5s ease-out both;}
.logo{font-family:'Cormorant Garamond',serif;font-size:18px;font-weight:700;color:var(--choco);}
.spacer{flex:1;}
.ibtn{background:none;border:none;cursor:pointer;width:36px;height:36px;border-radius:50%;
  display:flex;align-items:center;justify-content:center;font-size:18px;
  transition:background .2s;position:relative;flex-shrink:0;}
.ibtn:hover{background:rgba(255,184,0,.12);}
.ibtn.factive{background:rgba(255,184,0,.2);}
.fdot{position:absolute;top:4px;right:4px;width:7px;height:7px;border-radius:50%;background:var(--jam);pointer-events:none;}
.cbadge{position:absolute;top:-2px;right:-2px;background:var(--jam);color:#fff;border-radius:50%;
  width:17px;height:17px;font-size:9px;font-weight:900;display:flex;align-items:center;justify-content:center;}
.cbadge.pop{animation:cartPop .42s cubic-bezier(.175,.885,.32,1.275);}
.sinput{flex:1;border:none;outline:none;background:transparent;
  font-family:'Nunito',sans-serif;font-size:13px;color:var(--choco);animation:fadeIn .2s ease-out;}
.sinput::placeholder{color:rgba(61,40,23,.4);}

/* ── HOME HEADER ── */
.home-hdr{margin-bottom:22px;animation:bounceIn .55s .1s ease-out both;opacity:0;}
.h-title{font-family:'Cormorant Garamond',serif;font-size:32px;font-weight:700;color:var(--choco);line-height:1.2;}
.h-title em{font-style:italic;color:var(--amber);}
.h-sub{font-size:12px;color:var(--choco);opacity:.5;font-weight:600;margin-top:4px;}

/* ── HOME CATEGORY CARD ── */
.ccard{
  border-radius:24px;border:2px solid rgba(255,184,0,.26);
  background:rgba(255,255,255,.88);backdrop-filter:blur(14px);
  box-shadow:0 4px 18px rgba(255,184,0,.1);
  margin-bottom:12px;overflow:hidden;
  transition:opacity .35s ease,transform .35s cubic-bezier(.34,1.56,.64,1);
}
.ccard.clickable{cursor:pointer;}
.ccard.glow{border-color:var(--honey);background:#fff;animation:glowPulse 2.4s ease-in-out infinite;}
.ccard.dim{opacity:.5;transform:scaleY(.87);transform-origin:top center;pointer-events:none;}
.ccard-hdr{display:flex;align-items:center;gap:13px;padding:17px 18px;min-height:74px;}
.cc-icon{flex-shrink:0;}
.cc-name{font-family:'Cormorant Garamond',serif;font-size:20px;font-weight:700;color:var(--choco);line-height:1;}
.cc-sub{font-size:11px;color:var(--choco);opacity:.5;font-weight:600;margin-top:2px;}
.chev{font-size:15px;color:var(--honey);animation:chevWobble 3.5s ease-in-out infinite;display:inline-block;transition:transform .3s ease;}
.chev.open{transform:rotate(90deg)!important;animation:none;}
.ccard-body{padding:0 17px 17px;animation:fadeIn .35s ease-out;}
.cc-desc{font-size:13px;color:var(--choco);opacity:.7;line-height:1.65;margin-bottom:12px;}
.cc-ribbon{
  display:inline-flex;align-items:center;background:var(--jam);color:#fff;
  font-size:9.5px;font-weight:900;padding:5px 13px 5px 11px;
  border-radius:0 20px 20px 0;position:relative;letter-spacing:.5px;text-transform:uppercase;
  margin-left:8px;margin-bottom:14px;
  animation:badgeSlide .4s .2s cubic-bezier(.34,1.56,.64,1) both;opacity:0;}
.cc-ribbon::before{content:'';position:absolute;left:-8px;top:0;width:0;
  border-top:13px solid transparent;border-bottom:13px solid transparent;border-right:8px solid var(--jam);}

/* ── VIEW SHOP BUTTON ── */
.vsb{
  display:flex;align-items:center;justify-content:center;gap:6px;
  width:100%;padding:13px;margin-top:14px;
  border-radius:50px;border:2px solid var(--honey);
  background:transparent;color:var(--choco);
  font-family:'Nunito',sans-serif;font-weight:800;font-size:13px;
  cursor:pointer;transition:background .2s,color .2s;
  position:relative;z-index:10;
}
.vsb:hover,.vsb:active{background:var(--honey);color:#fff;}
.vsb-arrow{transition:transform .2s;display:inline-block;}
.vsb:hover .vsb-arrow,.vsb:active .vsb-arrow{transform:translateX(4px);}

/* ── PRODUCT CARD ── */
.pcard{
  border-radius:20px;border:2px solid rgba(255,184,0,.15);
  background:rgba(255,255,255,.95);box-shadow:0 2px 10px rgba(61,40,23,.06);
  overflow:hidden;cursor:pointer;position:relative;
  transition:border-color .3s,box-shadow .3s,margin-bottom .3s;
  margin-bottom:9px;animation:fadeIn .4s ease-out both;
}
.pcard.fresh{animation:breathe 3s ease-in-out infinite,fadeIn .4s ease-out both;}
.pcard.active{border-color:var(--honey);box-shadow:0 6px 24px rgba(255,184,0,.22),inset 0 0 26px rgba(255,184,0,.04);cursor:default;margin-bottom:16px;}
.pdot{position:absolute;top:13px;right:13px;width:9px;height:9px;border-radius:50%;background:var(--honey);animation:pulseGold 2s infinite;z-index:2;}
.p-hdr{display:flex;align-items:center;gap:10px;padding:12px 13px;}
.p-emj{font-size:30px;flex-shrink:0;}
.p-name{font-family:'Cormorant Garamond',serif;font-size:16px;font-weight:700;color:var(--choco);line-height:1.1;}
.p-sw{font-size:11px;color:var(--choco);opacity:.5;font-style:italic;margin-top:1px;}
.pshine{background:linear-gradient(90deg,var(--honey) 0%,#FFE566 36%,var(--honey) 52%,var(--amber) 100%);
  background-size:200% auto;-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;
  animation:shimmer 2.6s linear infinite;font-size:16px;font-weight:900;font-family:'Nunito',sans-serif;white-space:nowrap;}
.p-body{padding:0 13px 13px;animation:fadeIn .3s ease-out;}
.stage-row{display:flex;gap:13px;margin-bottom:12px;align-items:center;}
.pedestal{width:100px;height:100px;border-radius:50%;flex-shrink:0;
  background:radial-gradient(circle at 38% 32%,#fff,#FFF4DC 60%,#FFE5AA);
  box-shadow:0 5px 18px rgba(255,184,0,.26),inset 0 1px 5px rgba(255,255,255,.9);
  position:relative;display:flex;align-items:center;justify-content:center;}
.pedestal::after{content:'';position:absolute;inset:6px;border-radius:50%;
  border:1.5px dashed rgba(255,184,0,.45);animation:pedestalSpin 9s linear infinite;}
.p-float{font-size:46px;animation:floatBob 3s ease-in-out infinite;display:block;filter:drop-shadow(0 6px 10px rgba(255,184,0,.35));}
.p-dtxt{font-size:12px;color:var(--choco);opacity:.7;line-height:1.65;margin-bottom:8px;}
.atag{display:inline-flex;align-items:center;gap:4px;background:var(--honey);color:#fff;font-size:9px;font-weight:900;padding:3px 9px;border-radius:50px;margin-right:4px;}
.sburst{animation:pedestalSpin 3.5s linear infinite;display:inline-block;}
.lxs{font-size:10px;font-weight:800;color:var(--choco);opacity:.55;text-transform:uppercase;letter-spacing:.5px;margin-bottom:7px;}
.pills{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:11px;}
.pill{padding:6px 12px;border-radius:50px;border:1.5px solid rgba(61,40,23,.18);background:#fff;color:var(--choco);
  font-family:'Nunito',sans-serif;font-size:11px;font-weight:700;cursor:pointer;
  transition:all .2s cubic-bezier(.175,.885,.32,1.275);}
.pill.on{background:var(--honey);border-color:var(--honey);color:#fff;transform:scale(1.07);}
.abtn{width:100%;padding:13px;border-radius:50px;border:none;
  background:linear-gradient(135deg,var(--honey),#FF6B35);color:#fff;
  font-family:'Nunito',sans-serif;font-size:13.5px;font-weight:900;
  cursor:pointer;transition:transform .15s,background .3s;position:relative;overflow:hidden;}
.abtn:active{transform:scale(.95);}
.abtn.done{background:var(--mint)!important;}
.cwrap{position:absolute;inset:0;pointer-events:none;overflow:visible;}
.cp{position:absolute;border-radius:2px;bottom:50%;animation:confettiUp .65s ease-out forwards;}
.rhost{position:absolute;inset:0;overflow:hidden;pointer-events:none;border-radius:inherit;z-index:3;}
.rip{position:absolute;width:36px;height:36px;margin:-18px;border-radius:50%;background:rgba(255,184,0,.28);animation:rippleOut .55s linear;}

/* ── SHOP PAGE HEADER ── */
.shop-hdr{padding:0 14px 16px;}
.shop-title-row{display:flex;align-items:flex-end;gap:12px;margin-bottom:4px;}
.shop-big-icon{font-size:42px;line-height:1;}
.shop-title{font-family:'Cormorant Garamond',serif;font-size:28px;font-weight:700;color:var(--choco);line-height:1.15;}
.shop-title em{font-style:italic;color:var(--amber);}
.shop-sub{font-size:12px;color:var(--choco);opacity:.5;font-weight:600;margin-top:3px;}
.shop-ribbon{
  display:inline-flex;align-items:center;background:var(--jam);color:#fff;
  font-size:9px;font-weight:900;padding:4px 12px 4px 10px;
  border-radius:0 16px 16px 0;margin-left:8px;margin-top:10px;
  position:relative;letter-spacing:.4px;text-transform:uppercase;}
.shop-ribbon::before{content:'';position:absolute;left:-7px;top:0;width:0;
  border-top:11px solid transparent;border-bottom:11px solid transparent;border-right:7px solid var(--jam);}

/* search bar */
.search-bar{
  margin:0 14px 14px;background:#fff;border-radius:50px;
  border:1.5px solid rgba(255,184,0,.4);padding:10px 16px;
  display:flex;align-items:center;gap:8px;
  animation:fadeIn .2s ease-out;box-shadow:0 2px 10px rgba(255,184,0,.1);}
.sf{flex:1;border:none;outline:none;font-family:'Nunito',sans-serif;font-size:13px;color:var(--choco);}
.sf::placeholder{color:rgba(61,40,23,.4);}
.sclear{background:none;border:none;cursor:pointer;font-size:14px;color:rgba(61,40,23,.35);padding:2px;}

.deck{padding:0 14px 20px;}
.no-res{text-align:center;padding:40px 20px;}
.no-res-icon{font-size:50px;display:block;margin-bottom:12px;}
.no-res-txt{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:20px;color:var(--choco);opacity:.6;}

/* ── FILTER MODAL ── */
.fm-veil{position:fixed;inset:0;background:rgba(61,40,23,.3);backdrop-filter:blur(4px);z-index:300;}
.fm-box{
  position:fixed;top:72px;left:50%;transform:translateX(-50%);
  width:88%;max-width:360px;background:#fff;border-radius:22px;
  box-shadow:0 12px 44px rgba(61,40,23,.18);z-index:301;overflow:hidden;
  animation:filterDrop .28s cubic-bezier(.34,1.56,.64,1) both;}
.fm-top{padding:16px 18px 12px;border-bottom:1px solid rgba(255,184,0,.16);
  display:flex;align-items:center;justify-content:space-between;}
.fm-t{font-family:'Cormorant Garamond',serif;font-size:19px;font-weight:700;color:var(--choco);}
.fm-x{background:none;border:none;cursor:pointer;font-size:20px;color:rgba(61,40,23,.4);line-height:1;}
.fm-sec{padding:14px 18px 0;}
.fm-lbl{font-size:10px;font-weight:900;color:var(--choco);opacity:.45;text-transform:uppercase;letter-spacing:.6px;margin-bottom:8px;}
.fm-pills{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:14px;}
.fm-pill{padding:7px 14px;border-radius:50px;border:1.5px solid rgba(61,40,23,.18);background:#fff;color:var(--choco);
  font-family:'Nunito',sans-serif;font-size:12px;font-weight:700;cursor:pointer;
  transition:all .2s cubic-bezier(.175,.885,.32,1.275);}
.fm-pill.on{background:var(--honey);border-color:var(--honey);color:#fff;transform:scale(1.05);}
.fm-foot{padding:14px 18px 18px;display:flex;gap:8px;}
.fm-rst{flex:1;padding:12px;border-radius:50px;background:transparent;border:1.5px solid rgba(61,40,23,.2);
  color:var(--choco);font-family:'Nunito',sans-serif;font-weight:700;font-size:13px;cursor:pointer;transition:all .2s;}
.fm-rst:hover{border-color:var(--jam);color:var(--jam);}
.fm-apl{flex:2;padding:12px;border-radius:50px;border:none;
  background:linear-gradient(135deg,var(--honey),#FF6B35);color:#fff;
  font-family:'Nunito',sans-serif;font-weight:900;font-size:13px;cursor:pointer;transition:transform .15s;}
.fm-apl:active{transform:scale(.97);}

/* ── CART SHEET ── */
.veil{position:fixed;inset:0;background:rgba(61,40,23,.4);backdrop-filter:blur(6px);z-index:200;}
.bsheet{position:fixed;bottom:0;left:0;right:0;background:var(--cream);
  border-radius:28px 28px 0 0;z-index:201;max-height:82vh;overflow-y:auto;
  animation:slideUp .38s cubic-bezier(.34,1.3,.64,1);
  box-shadow:0 -8px 44px rgba(61,40,23,.14);}
.shandle{width:36px;height:4px;border-radius:2px;background:rgba(61,40,23,.18);
  margin:12px auto 10px;animation:handlePulse 2.5s ease-in-out infinite;}
.stitle{font-family:'Cormorant Garamond',serif;font-size:22px;font-weight:700;color:var(--choco);padding:0 18px 13px;}
.citem{display:flex;align-items:center;gap:9px;background:#fff;border-radius:13px;
  padding:10px 12px;margin:0 18px 7px;box-shadow:0 2px 7px rgba(61,40,23,.07);animation:fadeIn .3s ease-out;}
.ci-e{font-size:26px;flex-shrink:0;}
.ci-n{font-weight:700;font-size:13px;color:var(--choco);line-height:1.2;}
.ci-m{font-size:11px;opacity:.5;color:var(--choco);}
.ci-r{background:rgba(196,30,58,.1);border:none;border-radius:8px;padding:6px 9px;
  cursor:pointer;color:var(--jam);font-size:13px;flex-shrink:0;transition:background .2s;}
.ci-r:hover{background:rgba(196,30,58,.2);}
.prow{display:flex;gap:10px;padding:0 18px 12px;}
.mbtn{flex:1;background:#00A650;color:#fff;border:none;border-radius:11px;padding:12px;
  font-family:'Nunito',sans-serif;font-weight:900;font-size:13px;cursor:pointer;
  transition:all .2s;box-shadow:0 3px 10px rgba(0,166,80,.2);}
.mbtn.sel{box-shadow:0 0 0 3px rgba(0,166,80,.35),0 3px 10px rgba(0,166,80,.2);animation:pulseGold 1.8s infinite;}
.kbtn{flex:1;background:rgba(26,58,92,.09);color:#1a3a5c;border:none;border-radius:11px;padding:12px;
  font-family:'Nunito',sans-serif;font-weight:900;font-size:13px;cursor:pointer;transition:all .2s;}
.kbtn.sel{background:#1a3a5c;color:#fff;}
.tbar{position:sticky;bottom:0;background:#fff;padding:13px 18px 20px;
  border-top:2.5px solid transparent;border-image:linear-gradient(90deg,var(--honey),#FF6B35) 1;}
.trow{display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;}
.tlbl{font-weight:800;font-size:15px;color:var(--choco);}
.empty{text-align:center;padding:44px 20px;}
.eicon{font-size:60px;display:block;margin-bottom:12px;}
.etitle{font-family:'Cormorant Garamond',serif;font-style:italic;font-size:22px;color:var(--choco);opacity:.7;}
.esub{font-size:12px;opacity:.4;color:var(--choco);margin-top:4px;}
`;

/* ─── DATA ─────────────────────────────────────────── */
const CATS = [
  { id:"cakes", label:"Cakes", sw:"Keki", icon:"🎂", badge:"Top Rated ⭐",
    desc:"Layered dreams baked daily — Black Forest, Lemon Drizzle, and Chocolate Fudge fresh every morning.",
    filterTags:["All","Chocolate","Fruit","Vegan"],
    products:[
      {id:"c1",name:"Black Forest Slice",sw:"Msitu Mweusi",price:450,emoji:"🎂",badge:"Chef's Special",tag:"Chocolate",
       desc:"Dark chocolate layers with morello cherries & fresh cream.",
       sizes:["Slice","Half Cake","Full Cake"],customs:["Extra Cream","Gluten Free","Less Sugar"]},
      {id:"c2",name:"Lemon Drizzle",sw:"Limao Tamu",price:380,emoji:"🍋",badge:"Fresh Batch",tag:"Fruit",
       desc:"Zesty lemon sponge with a crystallised citrus glaze.",
       sizes:["Slice","Half","Whole"],customs:["Extra Icing","Vegan","Add Berries"]},
      {id:"c3",name:"Chocolate Fudge",sw:"Chokoleti Tamu",price:500,emoji:"🍫",badge:"Chef's Special",tag:"Chocolate",
       desc:"Triple chocolate ganache with a salted caramel core.",
       sizes:["Slice","6-inch","8-inch"],customs:["Extra Fudge","Salted Caramel","Nut-Free"]},
      {id:"c4",name:"Coconut Vegan",sw:"Keki ya Nazi",price:420,emoji:"🥥",badge:"Fresh Batch",tag:"Vegan",
       desc:"Light coconut sponge with mango cream — 100% plant-based.",
       sizes:["Slice","Half","Whole"],customs:["Extra Mango","Toasted Coconut","Less Sweet"]},
    ]},
  { id:"breads", label:"Breads", sw:"Mikate", icon:"🍞", badge:"Mkate wa Leo 🌅",
    desc:"Warm from the oven. Sourdough loaves, hand-rolled chapati, and coconut mandazi every morning.",
    filterTags:["All","Sourdough","Flatbread","Sweet"],
    products:[
      {id:"b1",name:"Sourdough Loaf",sw:"Mkate Chachu",price:280,emoji:"🍞",badge:"Fresh Batch",tag:"Sourdough",
       desc:"48-hour fermented sourdough with a crackling artisan crust.",
       sizes:["Half","Full","Sliced"],customs:["Seeded","Whole Wheat","Extra Crust"]},
      {id:"b2",name:"Chapati (12 pcs)",sw:"Chapati Mbili Mbili",price:200,emoji:"🫓",badge:"Chef's Special",tag:"Flatbread",
       desc:"Soft layered chapati hand-rolled with pure ghee.",
       sizes:["6 pcs","12 pcs","24 pcs"],customs:["Extra Ghee","Whole Wheat","Thin Crust"]},
      {id:"b3",name:"Mandazi (6 pcs)",sw:"Maandazi Matamu",price:150,emoji:"🍩",badge:"Fresh Batch",tag:"Sweet",
       desc:"Coconut-spiced East African doughnuts, golden-fried to perfection.",
       sizes:["6 pcs","12 pcs"],customs:["Extra Coconut","Cinnamon Sugar","Plain"]},
    ]},
  { id:"pastries", label:"Pastries", sw:"Mikate ya Siagi", icon:"🥐", badge:"Mchezo wa Nyumbani 🏆",
    desc:"Buttery, flaky layers that shatter at first bite. Pure Parisian craft right here in Nairobi.",
    filterTags:["All","Laminated","Filled","Soft"],
    products:[
      {id:"p1",name:"Butter Croissant",sw:"Kroisani ya Siagi",price:320,emoji:"🥐",badge:"Chef's Special",tag:"Laminated",
       desc:"72-hour laminated dough — 27 buttery, feather-light layers.",
       sizes:["Single","Twin Pack","Box of 6"],customs:["Plain","Almond Filled","Ham & Cheese"]},
      {id:"p2",name:"Pain au Chocolat",sw:"Mkate Chokoleti",price:350,emoji:"🍫",badge:"Fresh Batch",tag:"Laminated",
       desc:"Dark Valrhona chocolate encased in crisp, golden pastry.",
       sizes:["Single","Twin Pack","Box of 4"],customs:["Dark Choc","Milk Choc","White Choc"]},
      {id:"p3",name:"Cinnamon Roll",sw:"Mkate wa Dalasini",price:290,emoji:"🌀",badge:"Chef's Special",tag:"Soft",
       desc:"Pillowy soft with cream cheese frosting & a deep cinnamon swirl.",
       sizes:["Single","Box of 4","Box of 8"],customs:["Extra Frosting","Pecan Nuts","Raisin-Free"]},
    ]},
];

const CC = ["#FFB800","#FF9500","#C41E3A","#4ECDC4","#FF6B35","#FFB800"];

/* ─── SHARED MICRO ─────────────────────────────────── */
function Confetti({ show }) {
  if (!show) return null;
  return (
    <div className="cwrap">
      {CC.map((c,i) => (
        <div key={i} className="cp" style={{
          background:c, left:`${12+i*13}%`,
          animationDelay:`${i*.06}s`,
          width:i%2===0?8:5, height:i%2===0?8:11
        }}/>
      ))}
    </div>
  );
}

function Ripple({ rips }) {
  return (
    <div className="rhost">
      {rips.map(r => <div key={r.id} className="rip" style={{left:r.x,top:r.y}}/>)}
    </div>
  );
}

function CartBadge({ count }) {
  const [pop,setPop] = useState(false);
  const prev = useRef(0);
  useEffect(() => {
    if (count > prev.current) {
      setPop(true);
      const t = setTimeout(() => setPop(false), 450);
      return () => clearTimeout(t);
    }
    prev.current = count;
  }, [count]);
  if (!count) return null;
  return <div className={`cbadge${pop?" pop":""}`}>{count}</div>;
}

function Pills({ opts, val, multi, sel=[], onChange }) {
  return (
    <div className="pills">
      {opts.map(o => {
        const on = multi ? sel.includes(o) : val===o;
        return (
          <button key={o} className={`pill${on?" on":""}`}
            onClick={e => { e.stopPropagation(); onChange(o); }}>
            {o}
          </button>
        );
      })}
    </div>
  );
}

/* ─── PRODUCT CARD ─────────────────────────────────── */
function ProductCard({ product, expanded, onToggle, onAddToCart }) {
  const [size,setSize] = useState(product.sizes[0]);
  const [cust,setCust] = useState([]);
  const [done,setDone] = useState(false);
  const [conf,setConf] = useState(false);
  const [rips,setRips] = useState([]);

  const isFresh = product.badge === "Fresh Batch";
  const isSpecial = product.badge === "Chef's Special";

  const addRip = e => {
    const rect = e.currentTarget.getBoundingClientRect();
    const id = Date.now() + Math.random();
    setRips(r => [...r, {id, x:e.clientX-rect.left, y:e.clientY-rect.top}]);
    setTimeout(() => setRips(r => r.filter(x => x.id!==id)), 600);
  };

  const handleAdd = e => {
    e.stopPropagation();
    addRip(e);
    onAddToCart({...product, size, cust});
    setDone(true); setConf(true);
    setTimeout(() => { setDone(false); setConf(false); }, 1600);
  };

  const tog = c => setCust(p => p.includes(c) ? p.filter(x=>x!==c) : [...p,c]);

  let cls = "pcard";
  if (expanded) cls += " active";
  else if (isFresh) cls += " fresh";

  return (
    <div className={cls} onClick={!expanded ? onToggle : undefined}>
      <Ripple rips={rips}/>
      {(isFresh||isSpecial) && <div className="pdot"/>}
      <div className="p-hdr">
        <span className="p-emj">{product.emoji}</span>
        <div style={{flex:1}}>
          <div className="p-name">{product.name}</div>
          <div className="p-sw">{product.sw}</div>
        </div>
        <span className="pshine">KES {product.price}</span>
      </div>
      {expanded && (
        <div className="p-body">
          <div className="stage-row">
            <div className="pedestal"><span className="p-float">{product.emoji}</span></div>
            <div style={{flex:1}}>
              <p className="p-dtxt">{product.desc}</p>
              <span className="atag">
                {isSpecial ? <><span className="sburst">✦</span> {product.badge}</> : <>🌟 {product.badge}</>}
              </span>
            </div>
          </div>
          <div className="lxs">Size</div>
          <Pills opts={product.sizes} val={size} onChange={setSize}/>
          <div className="lxs" style={{marginTop:4}}>Customize</div>
          <Pills opts={product.customs} multi sel={cust} onChange={tog}/>
          <div style={{position:"relative",marginTop:11}}>
            <button className={`abtn${done?" done":""}`} onClick={handleAdd}>
              {done ? "✓  Kimeongezwa! Asante sana! 🎉" : `🛒  Ongeza kwa Kikapu · KES ${product.price}`}
            </button>
            <Confetti show={conf}/>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── FILTER MODAL ─────────────────────────────────── */
function FilterModal({ tags, active, onApply, onClose }) {
  const [local, setLocal] = useState([...active]);
  const toggle = t => setLocal(p => p.includes(t) ? p.filter(x=>x!==t) : [...p,t]);
  return (
    <>
      <div className="fm-veil" onClick={onClose}/>
      <div className="fm-box">
        <div className="fm-top">
          <span className="fm-t">Chagua Aina 🎛️</span>
          <button className="fm-x" onClick={onClose}>✕</button>
        </div>
        <div className="fm-sec">
          <div className="fm-lbl">Filter by Type</div>
          <div className="fm-pills">
            {tags.map(t => (
              <button key={t} className={`fm-pill${local.includes(t)?" on":""}`}
                onClick={() => toggle(t)}>{t}</button>
            ))}
          </div>
          <div className="fm-lbl">Bei / Price</div>
          <div className="fm-pills">
            {["Chini ya KES 200","KES 200–400","KES 400+"].map(r => (
              <button key={r} className="fm-pill" style={{fontSize:11}}>{r}</button>
            ))}
          </div>
          <div className="fm-lbl">Panga kwa / Sort</div>
          <div className="fm-pills" style={{marginBottom:0}}>
            {["Maarufu","Bei Ndogo","Bei Kubwa","Mpya"].map(s => (
              <button key={s} className="fm-pill">{s}</button>
            ))}
          </div>
        </div>
        <div className="fm-foot">
          <button className="fm-rst" onClick={() => { setLocal([]); onApply([]); }}>Weka Upya</button>
          <button className="fm-apl" onClick={() => onApply(local)}>Tazama Bidhaa ✓</button>
        </div>
      </div>
    </>
  );
}

/* ─── CART SHEET ───────────────────────────────────── */
function CartSheet({ items, onClose, onRemove }) {
  const [pay,setPay] = useState("mpesa");
  const total = items.reduce((s,i) => s + i.price, 0);
  return (
    <>
      <div className="veil" onClick={onClose}/>
      <div className="bsheet">
        <div className="shandle"/>
        {!items.length ? (
          <div className="empty">
            <span className="eicon">🫙</span>
            <p className="etitle">Kikapu chako kiko tupu</p>
            <p className="esub">"Your tray is empty"</p>
            <button className="abtn" style={{maxWidth:180,margin:"20px auto 0",display:"block"}} onClick={onClose}>
              Tazama Bidhaa
            </button>
          </div>
        ) : (
          <>
            <div className="stitle">Kikapu Chako 🛒</div>
            {items.map((it,i) => (
              <div key={i} className="citem">
                <span className="ci-e">{it.emoji}</span>
                <div style={{flex:1}}>
                  <div className="ci-n">{it.name}</div>
                  <div className="ci-m">{it.size||""}{it.cust?.length?" · "+it.cust.join(", "):""}</div>
                </div>
                <span className="pshine" style={{fontSize:13}}>KES {it.price}</span>
                <button className="ci-r" onClick={() => onRemove(i)}>✕</button>
              </div>
            ))}
            <div className="prow">
              <button className={`mbtn${pay==="mpesa"?" sel":""}`} onClick={() => setPay("mpesa")}>📱 M-Pesa</button>
              <button className={`kbtn${pay==="card"?" sel":""}`} onClick={() => setPay("card")}>💳 Kadi</button>
            </div>
            <div className="tbar">
              <div className="trow">
                <span className="tlbl">Jumla / Total</span>
                <span className="pshine" style={{fontSize:22}}>KES {total}</span>
              </div>
              <button className="abtn">💚 Lipa Sasa — KES {total}</button>
            </div>
          </>
        )}
      </div>
    </>
  );
}

/* ─── CATEGORY SHOP PAGE ───────────────────────────── */
function ShopPage({ cat, cartCount, onBack, onAddToCart, onOpenCart }) {
  const [expandedId, setExpandedId] = useState(cat.products[0]?.id ?? null);
  const [searchQ, setSearchQ] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState([]);

  const hasFilters = activeFilters.length > 0;

  const filtered = cat.products.filter(p => {
    const matchS = !searchQ ||
      p.name.toLowerCase().includes(searchQ.toLowerCase()) ||
      p.sw.toLowerCase().includes(searchQ.toLowerCase());
    const matchF = !hasFilters || activeFilters.includes(p.tag);
    return matchS && matchF;
  });

  const handleFilter = f => { setActiveFilters(f); setFilterOpen(false); };
  const toggleProduct = id => setExpandedId(prev => prev === id ? null : id);

  return (
    <div className="shop-wrap">
      {/* TOP BAR */}
      <div className="topbar">
        <button className="ibtn" onClick={onBack}
          style={{gap:4,width:"auto",paddingRight:8,fontFamily:"'Nunito',sans-serif",fontSize:13,fontWeight:800,color:"var(--choco)"}}>
          ← Back
        </button>
        <div className="spacer"/>
        {searchOpen
          ? <>
              <input className="sinput" autoFocus value={searchQ}
                placeholder="Tafuta katika aina hii..."
                onChange={e => setSearchQ(e.target.value)}
                onBlur={() => { if(!searchQ) setSearchOpen(false); }}/>
              {searchQ && <button className="ibtn" style={{fontSize:13}} onClick={() => { setSearchQ(""); setSearchOpen(false); }}>✕</button>}
            </>
          : <button className="ibtn" onClick={() => setSearchOpen(true)}>🔍</button>
        }
        <button className={`ibtn${hasFilters?" factive":""}`} onClick={() => setFilterOpen(true)}>
          ⚙️{hasFilters && <div className="fdot"/>}
        </button>
        <button className="ibtn" style={{position:"relative"}} onClick={onOpenCart}>
          🛍️<CartBadge count={cartCount}/>
        </button>
      </div>

      {/* PAGE HEADER */}
      <div className="shop-hdr">
        <div className="shop-title-row">
          <span className="shop-big-icon">{cat.icon}</span>
          <div>
            <div className="shop-title">{cat.label} <em>Shop</em></div>
            <div className="shop-sub">{cat.sw} · {filtered.length} bidhaa{hasFilters ? " (filtered)" : ""}</div>
          </div>
        </div>
        <div className="shop-ribbon">{cat.badge}</div>
      </div>

      {/* SEARCH BAR (always visible when searchOpen or has query) */}
      {(searchOpen || searchQ) && (
        <div className="search-bar">
          <span>🔍</span>
          <input className="sf" autoFocus value={searchQ}
            placeholder="Tafuta katika aina hii..."
            onChange={e => setSearchQ(e.target.value)}/>
          {searchQ && <button className="sclear" onClick={() => setSearchQ("")}>✕</button>}
        </div>
      )}

      {/* PRODUCT DECK */}
      <div className="deck">
        {filtered.length === 0
          ? <div className="no-res">
              <span className="no-res-icon">🔍</span>
              <p className="no-res-txt">Hakuna bidhaa zilizopatikana</p>
              <p style={{fontSize:12,opacity:.4,color:"var(--choco)",marginTop:4}}>"No items found"</p>
            </div>
          : filtered.map(p => (
              <ProductCard
                key={p.id}
                product={p}
                expanded={expandedId === p.id}
                onToggle={() => toggleProduct(p.id)}
                onAddToCart={onAddToCart}
              />
            ))
        }
      </div>

      {filterOpen && (
        <FilterModal
          tags={cat.filterTags}
          active={activeFilters}
          onApply={handleFilter}
          onClose={() => setFilterOpen(false)}
        />
      )}
    </div>
  );
}

/* ─── HOME CATEGORY CARD ───────────────────────────── */
function HomeCatCard({ cat, expanded, dimmed, onToggle, onGoShop, delay, onAddToCart }) {
  let cls = "ccard";
  if (!expanded && !dimmed) cls += " clickable";
  if (expanded) cls += " glow";
  if (dimmed) cls += " dim";

  const handleCardClick = () => {
    if (!expanded && !dimmed) onToggle();
  };

  const handleShopClick = e => {
    e.preventDefault();
    e.stopPropagation();
    onGoShop(cat.id);
  };

  return (
    <div className={cls}
      style={{animation:`bounceIn .5s ${delay}s ease-out both`, opacity:0}}
      onClick={handleCardClick}>

      {/* HEADER — always visible */}
      <div className="ccard-hdr">
        <span className="cc-icon" style={{fontSize: expanded ? 50 : 34}}>{cat.icon}</span>
        <div style={{flex:1}}>
          <div className="cc-name">{cat.label}</div>
          <div className="cc-sub">{cat.sw} · {cat.products.length} items</div>
        </div>
        <span className={`chev${expanded?" open":""}`}>❯</span>
      </div>

      {/* BODY — only when expanded */}
      {expanded && (
        <div className="ccard-body">
          <p className="cc-desc">{cat.desc}</p>
          <div className="cc-ribbon">{cat.badge}</div>

          {/* preview first 2 products (collapsed only, no interaction) */}
          {cat.products.slice(0,2).map(p => (
            <div key={p.id} className="pcard" style={{cursor:"default",marginBottom:9}} onClick={e => e.stopPropagation()}>
              <div className="p-hdr">
                <span className="p-emj">{p.emoji}</span>
                <div style={{flex:1}}>
                  <div className="p-name">{p.name}</div>
                  <div className="p-sw">{p.sw}</div>
                </div>
                <span className="pshine">KES {p.price}</span>
              </div>
            </div>
          ))}

          {/* THE BUTTON */}
          <button className="vsb" onClick={handleShopClick}>
            Tazama Duka Lote la {cat.label}
            <span className="vsb-arrow">→</span>
          </button>
        </div>
      )}
    </div>
  );
}

/* ─── ROOT ─────────────────────────────────────────── */
export default function App() {
  const [view, setView] = useState("home");        // "home" | "shop"
  const [shopCatId, setShopCatId] = useState(null);
  const [expanded, setExpanded] = useState(null);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchHome, setSearchHome] = useState(false);

  const addToCart = useCallback(item => setCart(p => [...p, item]), []);
  const removeFromCart = useCallback(i => setCart(p => p.filter((_,x) => x!==i)), []);

  const goToShop = id => {
    setShopCatId(id);
    setExpanded(null);
    setView("shop");
  };

  const goHome = () => {
    setView("home");
    setShopCatId(null);
  };

  const shopCat = CATS.find(c => c.id === shopCatId) ?? null;

  return (
    <>
      <style>{S}</style>
      <div className="root">
        <div className="hexbg"/>
        <div className="scroll">

          {/* ── SHOP PAGE ── */}
          {view === "shop" && shopCat && (
            <ShopPage
              cat={shopCat}
              cartCount={cart.length}
              onBack={goHome}
              onAddToCart={addToCart}
              onOpenCart={() => setCartOpen(true)}
            />
          )}

          {/* ── HOME PAGE ── */}
          {view === "home" && (
            <div className="home-wrap">
              {/* TOP BAR */}
              <div className="topbar home-bar">
                <span>🍯</span>
                <span className="logo">The Hive</span>
                <div className="spacer"/>
                {searchHome
                  ? <input className="sinput" autoFocus placeholder="Tafuta bidhaa..."
                      onBlur={() => setSearchHome(false)}/>
                  : <button className="ibtn" onClick={() => setSearchHome(true)}>🔍</button>
                }
                <button className="ibtn" style={{position:"relative"}} onClick={() => setCartOpen(true)}>
                  🛍️<CartBadge count={cart.length}/>
                </button>
              </div>

              {/* HOME HEADER */}
              <div className="home-hdr">
                <h1 className="h-title">Karibu, <em>Rafiki</em> 🌟</h1>
                <p className="h-sub">Fresh from the oven · Nairobi's finest</p>
              </div>

              {/* CATEGORY CARDS */}
              {CATS.map((cat, i) => (
                <HomeCatCard
                  key={cat.id}
                  cat={cat}
                  expanded={expanded === cat.id}
                  dimmed={expanded !== null && expanded !== cat.id}
                  onToggle={() => setExpanded(p => p === cat.id ? null : cat.id)}
                  onGoShop={goToShop}
                  delay={i * 0.15}
                  onAddToCart={addToCart}
                />
              ))}
            </div>
          )}

        </div>

        {/* CART — persists across all views */}
        {cartOpen && (
          <CartSheet
            items={cart}
            onClose={() => setCartOpen(false)}
            onRemove={removeFromCart}
          />
        )}
      </div>
    </>
  );
}
