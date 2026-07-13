import React from "react";
import ReactDOM from "react-dom/client";
import WorkspaceApp from "./workspace-app";
import PortalApp from "./portal-app";

const isPortal = window.location.pathname.indexOf("portal") !== -1;
const App = isPortal ? PortalApp : WorkspaceApp;

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
