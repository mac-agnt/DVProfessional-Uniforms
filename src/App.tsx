import { lazy, Suspense } from "react";
import { LogicHost } from "./runtime/logic";
import PulseLogic from "./logic/PulseLogic";
import AppShell from "./views/AppShell";

/* The customer portal, the new starter's phone and the fitter's tablet are their
   own routes, sharing the one DVProfessional dataset (src/dv/store.ts). */
const Portal = lazy(() => import("./views/portal/Portal"));
const PortalMe = lazy(() => import("./views/portal/PortalMe"));
const Fitter = lazy(() => import("./views/portal/Fitter"));

/* ── Backgrounds: change these per client ──────────────────────────────────
   Any CSS colour works (#hex, rgb(), oklch()). One colour each; the shading
   is worked out for you. */
const config = {
  /** Abstract background behind the Dashboard's KPI band. Hidden in the light theme. */
  dashboardBackdrop: "#1a2756",
  /** Show the Dashboard background at all. */
  kpiBackdropOn: true,
  /** Wash behind the Records hero (Files and Contacts) and the New record dialog.
      Leave as "" to use the current theme's own gradient. */
  recordsBackdrop: "",
};

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "");
  const route = path === "/portal/me" ? <PortalMe /> : path === "/portal" ? <Portal /> : path === "/fittings/mobile" ? <Fitter /> : null;
  if (route) return <Suspense fallback={null}>{route}</Suspense>;
  return <LogicHost logic={PulseLogic} view={AppShell} props={config} />;
}
