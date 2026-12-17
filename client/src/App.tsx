import { useEffect, lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";
import { useAgeGate } from "./hooks/useAgeGate";
import Home from "./pages/Home";

const AccessDenied = lazy(() => import("./components/AccessDenied"));
const AgeGate = lazy(() => import("./components/AgeGate"));
const NotFound = lazy(() => import("./pages/NotFound"));
const KanpurHub = lazy(() => import("./pages/KanpurHub"));
const LucknowHub = lazy(() => import("./pages/LucknowHub"));
const ServiceDetail = lazy(() => import("./pages/ServiceDetail"));
const AreaDetail = lazy(() => import("./pages/AreaDetail"));

function RedirectToAnchor({ anchor }: { anchor: string }) {
  useEffect(() => {
    // Smooth scroll to the target anchor on initial mount
    const hash = anchor.startsWith("#") ? anchor : `#${anchor}`;
    if (window.location.hash !== hash) {
      window.history.replaceState(null, "", `/${hash}`);
    }
    const target = document.getElementById(anchor.replace(/^#/, ""));
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [anchor]);

  return <Home />;
}

function Router() {
  return (
    <Switch>
      {/* Root SPA */}
      <Route path="/" component={Home} />

      {/* Real Standalone Indexable Pages */}
      <Route path="/kanpur" component={KanpurHub} />
      <Route path="/lucknow" component={LucknowHub} />
      <Route path="/services/:slug" component={ServiceDetail} />
      <Route path="/kanpur/:slug" component={AreaDetail} />
      <Route path="/lucknow/:slug" component={AreaDetail} />
      <Route path="/areas/:slug" component={AreaDetail} />

      {/* Legacy Canonical Redirects to SPA Anchors (Excluded from Sitemap) */}
      <Route path="/kanpur-escorts">
        {() => <RedirectToAnchor anchor="cities-coverage" />}
      </Route>
      <Route path="/lucknow-escorts">
        {() => <RedirectToAnchor anchor="cities-coverage" />}
      </Route>
      <Route path="/profiles">
        {() => <RedirectToAnchor anchor="models" />}
      </Route>
      <Route path="/services">
        {() => <RedirectToAnchor anchor="services" />}
      </Route>
      <Route path="/about">
        {() => <RedirectToAnchor anchor="about" />}
      </Route>
      <Route path="/contact">
        {() => <RedirectToAnchor anchor="contact" />}
      </Route>
      <Route path="/reviews">
        {() => <RedirectToAnchor anchor="reviews" />}
      </Route>
      <Route path="/faq">
        {() => <RedirectToAnchor anchor="faq" />}
      </Route>
      <Route path="/pricing">
        {() => <RedirectToAnchor anchor="pricing-policy" />}
      </Route>
      <Route path="/terms">
        {() => <RedirectToAnchor anchor="terms" />}
      </Route>

      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AgeGatedApp() {
  const { status, accept, decline } = useAgeGate();

  if (status === "declined") {
    return (
      <Suspense fallback={null}>
        <AccessDenied
          onReset={() => {
            try {
              localStorage.removeItem("ageGateAccepted");
              localStorage.removeItem("ageGateDeclined");
            } catch {
              /* noop */
            }
            window.location.reload();
          }}
        />
      </Suspense>
    );
  }

  return (
    <TooltipProvider>
      <Toaster />
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#08070b] flex items-center justify-center text-[#dfb76c] text-xs uppercase tracking-widest">
            Loading...
          </div>
        }
      >
        <Router />
      </Suspense>
      {status === "pending" && (
        <Suspense fallback={null}>
          <div className="fixed inset-0 z-50">
            <AgeGate onAccept={accept} onDecline={decline} />
          </div>
        </Suspense>
      )}
    </TooltipProvider>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <AgeGatedApp />
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
