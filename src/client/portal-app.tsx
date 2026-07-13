import React, { useState, useEffect } from "react";
import WizardForm from "./components/WizardForm";
import RequestTracker from "./components/RequestTracker";
import RequestDetail from "./components/RequestDetail";
import Confirmation from "./components/Confirmation";
import "./portal.css";

function getView() {
  const params = new URLSearchParams(window.location.search);
  return {
    view: params.get("view") || "tracker",
    id: params.get("id") || null,
    number: params.get("number") || null
  };
}

export default function App() {
  const [route, setRoute] = useState(getView());

  useEffect(() => {
    const onPop = () => setRoute(getView());
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  function navigate(view: string, id?: string, number?: string) {
    const params = new URLSearchParams();
    params.set("view", view);
    if (id) params.set("id", id);
    if (number) params.set("number", number);
    const path = `?${params.toString()}`;
    if ((window as any).self !== (window as any).top) {
      (window as any).CustomEvent.fireTop("magellanNavigator.permalink.set", {
        relativePath: path, title: "Security Testing Portal"
      });
    } else {
      window.history.pushState({}, "", path);
    }
    setRoute({ view, id: id || null, number: number || null });
  }

  switch (route.view) {
    case "new":
      return <WizardForm onSubmitted={(id, num) => navigate("confirm", id, num)} onCancel={() => navigate("tracker")} />;
    case "confirm":
      return <Confirmation number={route.number} onTrack={() => navigate("tracker")} />;
    case "detail":
      return <RequestDetail id={route.id} onBack={() => navigate("tracker")} />;
    default:
      return <RequestTracker onNew={() => navigate("new")} onSelect={(id) => navigate("detail", id)} />;
  }
}
