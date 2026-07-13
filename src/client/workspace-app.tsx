import React, { useState, useEffect } from "react";
import { ShieldCheck, LayoutDashboard, ListTodo, FileSearch, PlusCircle } from "lucide-react";
import Dashboard from "./components/workspace/Dashboard";
import RequestQueue from "./components/workspace/RequestQueue";
import FulfilForm from "./components/workspace/FulfilForm";
import IntakeForm from "./components/workspace/IntakeForm";
import "./workspace.css";

function getView() {
  const p = new URLSearchParams(window.location.search);
  return { view: p.get("view") || "dashboard", id: p.get("id") || null };
}

export default function WorkspaceApp() {
  const [route, setRoute] = useState(getView());

  useEffect(() => {
    const onPop = () => setRoute(getView());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  function navigate(view: string, id?: string) {
    const params = new URLSearchParams();
    params.set("view", view);
    if (id) params.set("id", id);
    const path = `?${params.toString()}`;
    if ((window as any).self !== (window as any).top) {
      (window as any).CustomEvent.fireTop("magellanNavigator.permalink.set", { relativePath: path, title: "Security Team Workspace" });
    } else {
      window.history.pushState({}, "", path);
    }
    setRoute({ view, id: id || null });
  }

  const userName = (window as any).NOW?.user_display_name || (window as any).NOW?.user_name || "User";

  const NAV_LEFT = [
    { key: "dashboard", label: "Dashboard", icon: <LayoutDashboard size={16} /> },
    { key: "queue", label: "Request Queue", icon: <ListTodo size={16} /> }
  ];

  return (
    <div className="ws-app">
      <header className="ws-header">
        <div className="ws-header__brand">
          <ShieldCheck size={24} />
          <span className="ws-header__title">Security Testing Management</span>
        </div>
        <nav className="ws-header__nav">
          {NAV_LEFT.map(n => (
            <button key={n.key} className={`ws-header__link ${route.view === n.key ? "ws-header__link--active" : ""}`} onClick={() => navigate(n.key)}>
              {n.icon} {n.label}
            </button>
          ))}
          <button style={{ marginLeft: "auto" }} className={`ws-header__link ${route.view === "intake" ? "ws-header__link--active" : ""}`} onClick={() => navigate("intake")}>
            <PlusCircle size={16} /> New Request
          </button>
        </nav>
        <div className="ws-header__user">
          <span className="ws-header__avatar">{userName.charAt(0)}</span>
          <span className="ws-header__uname">{userName}</span>
        </div>
      </header>
      <main className="ws-main">
        {route.view === "dashboard" && <Dashboard onOpenRequest={(id) => navigate("fulfil", id)} onNewRequest={() => navigate("intake")} />}
        {route.view === "intake" && <IntakeForm onBack={() => navigate("dashboard")} onCreated={(id) => navigate("fulfil", id)} />}
        {route.view === "queue" && <RequestQueue onSelect={(id) => navigate("fulfil", id)} />}
        {route.view === "fulfil" && route.id && <FulfilForm id={route.id} onBack={() => navigate("queue")} />}
      </main>
    </div>
  );
}
