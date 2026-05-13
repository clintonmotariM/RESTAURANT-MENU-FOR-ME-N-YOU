import { Routes, Route, Navigate, Link, useLocation } from "react-router";
import ClientApp from "./pages/client";
import WaiterApp from "./pages/waiter";
import KdsApp from "./pages/kds";
import ManagerApp from "./pages/manager";

function PreviewNav() {
  const loc = useLocation();
  const tabs = [
    { path: "/", label: "🍯 Client" },
    { path: "/waiter", label: "🍽️ Waiter" },
    { path: "/kds", label: "👨‍🍳 KDS" },
    { path: "/manager", label: "📊 Manager" },
  ];
  return (
    <div style={{
      position: "fixed",
      bottom: 0, left: 0, right: 0,
      zIndex: 99999,
      display: "flex",
      background: "#1a1a2e",
      borderTop: "2px solid #f59e0b",
      fontFamily: "system-ui, sans-serif",
      fontSize: 13,
    }}>
      {tabs.map(t => (
        <Link
          key={t.path}
          to={t.path}
          style={{
            flex: 1,
            padding: "10px 4px",
            textAlign: "center",
            color: loc.pathname === t.path ? "#f59e0b" : "#94a3b8",
            textDecoration: "none",
            fontWeight: loc.pathname === t.path ? 700 : 500,
            background: loc.pathname === t.path ? "rgba(245,158,11,0.12)" : "transparent",
            borderBottom: loc.pathname === t.path ? "3px solid #f59e0b" : "3px solid transparent",
            transition: "all 0.2s",
          }}
        >
          {t.label}
        </Link>
      ))}
    </div>
  );
}

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<ClientApp />} />
        <Route path="/waiter" element={<WaiterApp />} />
        <Route path="/kds" element={<KdsApp />} />
        <Route path="/manager" element={<ManagerApp />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <PreviewNav />
    </>
  );
}

export default App;
