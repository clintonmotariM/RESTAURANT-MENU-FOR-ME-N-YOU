import { useState, useEffect, useRef, useCallback } from "react";
import { trpc } from "@/providers/trpc";
import "../styles/client.css";

const CC = ["#FFB800", "#FF9500", "#C41E3A", "#4ECDC4", "#FF6B35", "#FFB800"];

/* ─── SHARED MICRO ─────────────────────────────────── */
function Confetti({ show }: { show: boolean }) {
  if (!show) return null;
  return (
    <div className="cwrap">
      {CC.map((c, i) => (
        <div key={i} className="cp" style={{
          background: c, left: `${12 + i * 13}%`,
          animationDelay: `${i * .06}s`,
          width: i % 2 === 0 ? 8 : 5, height: i % 2 === 0 ? 8 : 11
        }} />
      ))}
    </div>
  );
}

function Ripple({ rips }: { rips: { id: number; x: number; y: number }[] }) {
  return (
    <div className="rhost">
      {rips.map(r => <div key={r.id} className="rip" style={{ left: r.x, top: r.y }} />)}
    </div>
  );
}

function CartBadge({ count }: { count: number }) {
  const [pop, setPop] = useState(false);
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
  return <div className={`cbadge${pop ? " pop" : ""}`}>{count}</div>;
}

function Pills({ opts, val, multi, sel = [], onChange }: {
  opts: string[]; val?: string; multi?: boolean; sel?: string[];
  onChange: (o: string) => void;
}) {
  return (
    <div className="pills">
      {opts.map(o => {
        const on = multi ? sel.includes(o) : val === o;
        return (
          <button key={o} className={`pill${on ? " on" : ""}`}
            onClick={e => { e.stopPropagation(); onChange(o); }}>
            {o}
          </button>
        );
      })}
    </div>
  );
}

/* ─── PRODUCT CARD ─────────────────────────────────── */
function ProductCard({ product, expanded, onToggle, onAdd }: {
  product: any; expanded: boolean; onToggle: () => void;
  onAdd: (item: any) => void;
}) {
  const defaultSize = product.sizes?.find((s: any) => s.isDefault)?.name || product.sizes?.[0]?.name || "";
  const [size, setSize] = useState(defaultSize);
  const [cust, setCust] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const [conf, setConf] = useState(false);
  const [rips, setRips] = useState<{ id: number; x: number; y: number }[]>([]);

  const isFresh = product.badge === "Fresh Batch";
  const isSpecial = product.badge === "Chef's Special";

  const sizeMult = product.sizes?.find((s: any) => s.name === size)?.priceMultiplier || 1;
  const custCost = product.modifiers?.filter((m: any) => cust.includes(m.name))
    .reduce((sum: number, m: any) => sum + Number(m.priceAdjustment), 0) || 0;
  const finalPrice = Math.round(product.price * sizeMult + custCost);

  const addRip = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const id = Date.now() + Math.random();
    setRips(r => [...r, { id, x: e.clientX - rect.left, y: e.clientY - rect.top }]);
    setTimeout(() => setRips(r => r.filter(x => x.id !== id)), 600);
  };

  const handleAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addRip(e);
    onAdd({
      ...product,
      size,
      sizeName: size,
      cust,
      finalPrice,
      unitPrice: finalPrice,
    });
    setDone(true); setConf(true);
    setTimeout(() => { setDone(false); setConf(false); }, 1600);
  };

  const tog = (c: string) => setCust(p => p.includes(c) ? p.filter(x => x !== c) : [...p, c]);

  let cls = "pcard";
  if (expanded) cls += " active";
  else if (isFresh) cls += " fresh";

  const modNames = product.modifiers?.map((m: any) => m.name) || [];
  const sizeNames = product.sizes?.map((s: any) => s.name) || [];

  return (
    <div className={cls} onClick={!expanded ? onToggle : undefined}>
      <Ripple rips={rips} />
      {(isFresh || isSpecial) && <div className="pdot" />}
      <div className="p-hdr">
        <span className="p-emj">
          {product.emoji === "cake" ? "🎂" :
           product.emoji === "lemon" ? "🍋" :
           product.emoji === "chocolate" ? "🍫" :
           product.emoji === "coconut" ? "🥥" :
           product.emoji === "bread" ? "🍞" :
           product.emoji === "flatbread" ? "🫓" :
           product.emoji === "doughnut" ? "🍩" :
           product.emoji === "croissant" ? "🥐" :
           product.emoji === "cinnamon" ? "🌀" : "🍰"}
        </span>
        <div style={{ flex: 1 }}>
          <div className="p-name">{product.name}</div>
          <div className="p-sw">{product.swahiliName}</div>
        </div>
        <span className="pshine">KES {product.price}</span>
      </div>
      {expanded && (
        <div className="p-body">
          <div className="stage-row">
            <div className="pedestal">
              <span className="p-float">
                {product.emoji === "cake" ? "🎂" :
                 product.emoji === "lemon" ? "🍋" :
                 product.emoji === "chocolate" ? "🍫" :
                 product.emoji === "coconut" ? "🥥" :
                 product.emoji === "bread" ? "🍞" :
                 product.emoji === "flatbread" ? "🫓" :
                 product.emoji === "doughnut" ? "🍩" :
                 product.emoji === "croissant" ? "🥐" :
                 product.emoji === "cinnamon" ? "🌀" : "🍰"}
              </span>
            </div>
            <div style={{ flex: 1 }}>
              <p className="p-dtxt">{product.description}</p>
              <span className="atag">
                {isSpecial ? <><span className="sburst">&#10022;</span> {product.badge}</> : <>🌟 {product.badge}</>}
              </span>
            </div>
          </div>
          {sizeNames.length > 0 && <>
            <div className="lxs">Size</div>
            <Pills opts={sizeNames} val={size} onChange={setSize} />
          </>}
          {modNames.length > 0 && <>
            <div className="lxs" style={{ marginTop: 4 }}>Customize</div>
            <Pills opts={modNames} multi sel={cust} onChange={tog} />
          </>}
          <div style={{ position: "relative", marginTop: 11 }}>
            <button className={`abtn${done ? " done" : ""}`} onClick={handleAdd}>
              {done ? "✓  Kimeongezwa! Asante sana! 🎉" : `🛒  Ongeza kwa Kikapu · KES ${finalPrice}`}
            </button>
            <Confetti show={conf} />
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── FILTER MODAL ─────────────────────────────────── */
function FilterModal({ tags, active, onApply, onClose }: {
  tags: string[]; active: string[]; onApply: (f: string[]) => void; onClose: () => void;
}) {
  const [local, setLocal] = useState([...active]);
  const toggle = (t: string) => setLocal(p => p.includes(t) ? p.filter(x => x !== t) : [...p, t]);
  return (
    <>
      <div className="fm-veil" onClick={onClose} />
      <div className="fm-box">
        <div className="fm-top">
          <span className="fm-t">Chagua Aina 🎛️</span>
          <button className="fm-x" onClick={onClose}>✕</button>
        </div>
        <div className="fm-sec">
          <div className="fm-lbl">Filter by Type</div>
          <div className="fm-pills">
            {tags.map(t => (
              <button key={t} className={`fm-pill${local.includes(t) ? " on" : ""}`}
                onClick={() => toggle(t)}>{t}</button>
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
function CartSheet({ items, onClose, onRemove, onPlaceOrder }: {
  items: any[]; onClose: () => void; onRemove: (i: number) => void;
  onPlaceOrder: (pay: string) => void;
}) {
  const [pay, setPay] = useState("mpesa");
  const total = items.reduce((s, i) => s + (i.unitPrice || i.price || 0), 0);
  return (
    <>
      <div className="veil" onClick={onClose} />
      <div className="bsheet">
        <div className="shandle" />
        {!items.length ? (
          <div className="empty">
            <span className="eicon">🫙</span>
            <p className="etitle">Kikapu chako kiko tupu</p>
            <p className="esub">"Your tray is empty"</p>
            <button className="abtn" style={{ maxWidth: 180, margin: "20px auto 0", display: "block" }} onClick={onClose}>
              Tazama Bidhaa
            </button>
          </div>
        ) : (
          <>
            <div className="stitle">Kikapu Chako 🛒</div>
            {items.map((it, i) => (
              <div key={i} className="citem">
                <span className="ci-e">
                  {it.emoji === "cake" ? "🎂" :
                   it.emoji === "lemon" ? "🍋" :
                   it.emoji === "chocolate" ? "🍫" :
                   it.emoji === "coconut" ? "🥥" :
                   it.emoji === "bread" ? "🍞" :
                   it.emoji === "flatbread" ? "🫓" :
                   it.emoji === "doughnut" ? "🍩" :
                   it.emoji === "croissant" ? "🥐" :
                   it.emoji === "cinnamon" ? "🌀" : "🍰"}
                </span>
                <div style={{ flex: 1 }}>
                  <div className="ci-n">{it.name}</div>
                  <div className="ci-m">{it.size || ""}{it.cust?.length ? " · " + it.cust.join(", ") : ""}</div>
                </div>
                <span className="pshine" style={{ fontSize: 13 }}>KES {it.unitPrice || it.price}</span>
                <button className="ci-r" onClick={() => onRemove(i)}>✕</button>
              </div>
            ))}
            <div className="prow">
              <button className={`mbtn${pay === "mpesa" ? " sel" : ""}`} onClick={() => setPay("mpesa")}>📱 M-Pesa</button>
              <button className={`kbtn${pay === "card" ? " sel" : ""}`} onClick={() => setPay("card")}>💳 Kadi</button>
            </div>
            <div className="tbar">
              <div className="trow">
                <span className="tlbl">Jumla / Total</span>
                <span className="pshine" style={{ fontSize: 22 }}>KES {total}</span>
              </div>
              <button className="abtn" onClick={() => onPlaceOrder(pay)}>💚 Lipa Sasa — KES {total}</button>
            </div>
          </>
        )}
      </div>
    </>
  );
}

/* ─── SHOP PAGE ────────────────────────────────────── */
function ShopPage({ cat, cartCount, onBack, onAddToCart, onOpenCart }: {
  cat: any; cartCount: number; onBack: () => void;
  onAddToCart: (item: any) => void; onOpenCart: () => void;
}) {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [searchQ, setSearchQ] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [filterOpen, setFilterOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState<string[]>([]);

  const { data: products, isLoading } = trpc.menu.itemsByCategory.useQuery({ categoryId: cat.id });

  const hasFilters = activeFilters.length > 0;

  const filtered = (products || []).filter((p: any) => {
    const matchS = !searchQ ||
      p.name.toLowerCase().includes(searchQ.toLowerCase()) ||
      p.swahiliName?.toLowerCase().includes(searchQ.toLowerCase());
    const matchF = !hasFilters || activeFilters.some(f =>
      p.dietaryTags?.includes(f) || p.name.toLowerCase().includes(f.toLowerCase())
    );
    return matchS && matchF;
  });

  const handleFilter = (f: string[]) => { setActiveFilters(f); setFilterOpen(false); };
  const toggleProduct = (id: string) => setExpandedId(prev => prev === id ? null : id);

  const filterTags = cat.filterTags || ["All"];

  return (
    <div className="shop-wrap">
      <div className="topbar">
        <button className="ibtn" onClick={onBack}
          style={{ gap: 4, width: "auto", paddingRight: 8, fontFamily: "'Nunito',sans-serif", fontSize: 13, fontWeight: 800, color: "var(--choco)" }}>
          ← Back
        </button>
        <div className="spacer" />
        {searchOpen
          ? <>
            <input className="sinput" autoFocus value={searchQ}
              placeholder="Tafuta katika aina hii..."
              onChange={e => setSearchQ(e.target.value)}
              onBlur={() => { if (!searchQ) setSearchOpen(false); }} />
            {searchQ && <button className="ibtn" style={{ fontSize: 13 }} onClick={() => { setSearchQ(""); setSearchOpen(false); }}>✕</button>}
          </>
          : <button className="ibtn" onClick={() => setSearchOpen(true)}>🔍</button>
        }
        <button className={`ibtn${hasFilters ? " factive" : ""}`} onClick={() => setFilterOpen(true)}>
          ⚙️{hasFilters && <div className="fdot" />}
        </button>
        <button className="ibtn" style={{ position: "relative" }} onClick={onOpenCart}>
          🛍️<CartBadge count={cartCount} />
        </button>
      </div>

      <div className="shop-hdr">
        <div className="shop-title-row">
          <span className="shop-big-icon">
            {cat.icon === "cake" ? "🎂" :
             cat.icon === "bread" ? "🍞" :
             cat.icon === "croissant" ? "🥐" : cat.icon}
          </span>
          <div>
            <div className="shop-title">{cat.name} <em>Shop</em></div>
            <div className="shop-sub">{cat.swahiliName} · {filtered.length} bidhaa{hasFilters ? " (filtered)" : ""}</div>
          </div>
        </div>
        <div className="shop-ribbon">{cat.badgeText}</div>
      </div>

      {(searchOpen || searchQ) && (
        <div className="search-bar">
          <span>🔍</span>
          <input className="sf" autoFocus value={searchQ}
            placeholder="Tafuta katika aina hii..."
            onChange={e => setSearchQ(e.target.value)} />
          {searchQ && <button className="sclear" onClick={() => setSearchQ("")}>✕</button>}
        </div>
      )}

      <div className="deck">
        {isLoading ? (
          <div className="no-res">
            <div className="no-res-txt">Loading...</div>
          </div>
        ) : filtered.length === 0 ? (
          <div className="no-res">
            <span className="no-res-icon">🔍</span>
            <p className="no-res-txt">Hakuna bidhaa zilizopatikana</p>
            <p style={{ fontSize: 12, opacity: .4, color: "var(--choco)", marginTop: 4 }}>"No items found"</p>
          </div>
        ) : filtered.map((p: any) => (
          <ProductCard
            key={p.id}
            product={p}
            expanded={expandedId === p.id}
            onToggle={() => toggleProduct(p.id)}
            onAdd={onAddToCart}
          />
        ))}
      </div>

      {filterOpen && (
        <FilterModal
          tags={filterTags}
          active={activeFilters}
          onApply={handleFilter}
          onClose={() => setFilterOpen(false)}
        />
      )}
    </div>
  );
}

/* ─── HOME CATEGORY CARD ───────────────────────────── */
function HomeCatCard({ cat, expanded, dimmed, onToggle, onGoShop, delay }: {
  cat: any; expanded: boolean; dimmed: boolean;
  onToggle: () => void; onGoShop: (id: string) => void; delay: number;
}) {
  let cls = "ccard";
  if (!expanded && !dimmed) cls += " clickable";
  if (expanded) cls += " glow";
  if (dimmed) cls += " dim";

  const { data: previewItems } = trpc.menu.itemsByCategory.useQuery(
    { categoryId: cat.id },
    { enabled: expanded }
  );

  const displayItems = previewItems?.slice(0, 2) || [];

  return (
    <div className={cls}
      style={{ animation: `bounceIn .5s ${delay}s ease-out both`, opacity: 0 }}
      onClick={() => { if (!expanded && !dimmed) onToggle(); }}>

      <div className="ccard-hdr">
        <span className="cc-icon" style={{ fontSize: expanded ? 50 : 34 }}>
          {cat.icon === "cake" ? "🎂" :
           cat.icon === "bread" ? "🍞" :
           cat.icon === "croissant" ? "🥐" : cat.icon}
        </span>
        <div style={{ flex: 1 }}>
          <div className="cc-name">{cat.name}</div>
          <div className="cc-sub">{cat.swahiliName} · {cat._count?.menuItems || displayItems.length || 0} items</div>
        </div>
        <span className={`chev${expanded ? " open" : ""}`}>❯</span>
      </div>

      {expanded && (
        <div className="ccard-body">
          <p className="cc-desc">{cat.description}</p>
          <div className="cc-ribbon">{cat.badgeText}</div>

          {displayItems.map((p: any) => (
            <div key={p.id} className="pcard" style={{ cursor: "default", marginBottom: 9 }} onClick={e => e.stopPropagation()}>
              <div className="p-hdr">
                <span className="p-emj">
                  {p.emoji === "cake" ? "🎂" :
                   p.emoji === "lemon" ? "🍋" :
                   p.emoji === "chocolate" ? "🍫" :
                   p.emoji === "coconut" ? "🥥" :
                   p.emoji === "bread" ? "🍞" :
                   p.emoji === "flatbread" ? "🫓" :
                   p.emoji === "doughnut" ? "🍩" :
                   p.emoji === "croissant" ? "🥐" :
                   p.emoji === "cinnamon" ? "🌀" : "🍰"}
                </span>
                <div style={{ flex: 1 }}>
                  <div className="p-name">{p.name}</div>
                  <div className="p-sw">{p.swahiliName}</div>
                </div>
                <span className="pshine">KES {p.price}</span>
              </div>
            </div>
          ))}

          <button className="vsb" onClick={e => { e.preventDefault(); e.stopPropagation(); onGoShop(cat.id); }}>
            Tazama Duka Lote la {cat.name}
            <span className="vsb-arrow">→</span>
          </button>
        </div>
      )}
    </div>
  );
}

/* ─── TABLE SELECTION ──────────────────────────────── */
function TableSelect({ onSelect }: { onSelect: (tableId: string) => void }) {
  const { data: tablesList } = trpc.session.tables.useQuery();

  return (
    <div className="table-select">
      <div className="home-hdr">
        <h1 className="h-title">Karibu, <em>Rafiki</em> 🌟</h1>
        <p className="h-sub">The Hive · Nairobi's finest bakery</p>
      </div>
      <p style={{ fontSize: 14, color: "var(--choco)", marginBottom: 8 }}>Chagua Meza Yako / Choose Your Table</p>
      <div className="table-grid">
        {(tablesList || []).map((t: any) => (
          <div key={t.id} className="table-card" onClick={() => onSelect(t.id)}>
            <div className="tc-num">{t.tableNumber}</div>
            <div className="tc-name">{t.tableName}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── ROOT ─────────────────────────────────────────── */
export default function ClientApp() {
  const [view, setView] = useState<"table" | "home" | "shop">("table");
  const [shopCatId, setShopCatId] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [cart, setCart] = useState<any[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchHome, setSearchHome] = useState(false);
  const [sessionId, setSessionId] = useState<string | null>(localStorage.getItem("hive_session"));
  const [, setTableId] = useState<string | null>(localStorage.getItem("hive_table"));

  const createSession = trpc.session.create.useMutation({
    onSuccess: (data) => {
      setSessionId(data.sessionId);
      setTableId(data.table.id);
      localStorage.setItem("hive_session", data.sessionId);
      localStorage.setItem("hive_table", data.table.id || "");
      setView("home");
    },
  });

  const { data: sessionData } = trpc.session.validate.useQuery(
    { sessionId: sessionId! },
    { enabled: !!sessionId }
  );

  const createOrder = trpc.order.create.useMutation();

  const { data: categories } = trpc.menu.categories.useQuery();

  const handleTableSelect = (tid: string) => {
    setTableId(tid);
    createSession.mutate({ tableId: tid });
  };

  const addToCart = useCallback((item: any) => setCart(p => [...p, item]), []);
  const removeFromCart = useCallback((i: number) => setCart(p => p.filter((_, x) => x !== i)), []);

  const goToShop = (id: string) => {
    setShopCatId(id);
    setExpanded(null);
    setView("shop");
  };

  const goHome = () => {
    setView("home");
    setShopCatId(null);
  };

  const shopCat = categories?.find((c: any) => c.id === shopCatId) ?? null;

  const handlePlaceOrder = (payMethod: string) => {
    if (!sessionId || !cart.length) return;
    const subtotal = cart.reduce((s, i) => s + (i.unitPrice || i.price || 0), 0);
    const tax = Math.round(subtotal * 0.16);
    const total = subtotal + tax;

    createOrder.mutate({
      sessionId,
      items: cart.map((item: any) => ({
        menuItemId: item.id,
        name: item.name,
        emoji: item.emoji,
        quantity: 1,
        unitPrice: item.unitPrice || item.price || 0,
        sizeOptionId: item.sizeOptionId || undefined,
        sizeName: item.sizeName || undefined,
        modifiers: item.cust?.map((c: string) => ({
          modifierId: "mod-" + c,
          name: c,
          price: 0,
        })) || [],
      })),
      subtotal,
      tax,
      total,
      paymentMethod: payMethod as "mpesa" | "card" | "cash",
    }, {
      onSuccess: () => {
        setCart([]);
        setCartOpen(false);
        alert("Order placed successfully! Asante sana! 🎉");
      },
      onError: (err) => {
        alert("Error placing order: " + err.message);
      },
    });
  };

  // If no valid session, show table select
  if (view === "table" || !sessionData) {
    return (
      <div className="client-root">
        <div className="hexbg" />
        <TableSelect onSelect={handleTableSelect} />
      </div>
    );
  }

  return (
    <div className="client-root">
      <div className="hexbg" />
      <div className="scroll">

        {view === "shop" && shopCat && (
          <ShopPage
            cat={shopCat}
            cartCount={cart.length}
            onBack={goHome}
            onAddToCart={addToCart}
            onOpenCart={() => setCartOpen(true)}
          />
        )}

        {view === "home" && (
          <div className="home-wrap">
            <div className="topbar home-bar">
              <span>🍯</span>
              <span className="logo">The Hive</span>
              <div className="spacer" />
              {searchHome
                ? <input className="sinput" autoFocus placeholder="Tafuta bidhaa..."
                    onBlur={() => setSearchHome(false)} />
                : <button className="ibtn" onClick={() => setSearchHome(true)}>🔍</button>
              }
              <button className="ibtn" style={{ position: "relative" }} onClick={() => setCartOpen(true)}>
                🛍️<CartBadge count={cart.length} />
              </button>
            </div>

            <div className="home-hdr">
              <h1 className="h-title">Karibu, <em>Rafiki</em> 🌟</h1>
              <p className="h-sub">Fresh from the oven · Nairobi's finest</p>
            </div>

            {(categories || []).map((cat: any, i: number) => (
              <HomeCatCard
                key={cat.id}
                cat={cat}
                expanded={expanded === cat.id}
                dimmed={expanded !== null && expanded !== cat.id}
                onToggle={() => setExpanded(p => p === cat.id ? null : cat.id)}
                onGoShop={goToShop}
                delay={i * 0.15}
              />
            ))}
          </div>
        )}

      </div>

      {cartOpen && (
        <CartSheet
          items={cart}
          onClose={() => setCartOpen(false)}
          onRemove={removeFromCart}
          onPlaceOrder={handlePlaceOrder}
        />
      )}
    </div>
  );
}
