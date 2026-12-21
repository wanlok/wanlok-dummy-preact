import { LocationProvider, Router, Route, hydrate, prerender as ssr } from "preact-iso";

import { Home } from "./pages/Home/index.jsx";
import { NotFound } from "./pages/NotFound.jsx";

export function App() {
  return (
    <LocationProvider>
      <main>
        <Router>
          <Route path="/" component={Home} />
          <Route default component={NotFound} />
        </Router>
      </main>
    </LocationProvider>
  );
}

if (typeof window !== "undefined") {
  hydrate(<App />, document.getElementById("app")!);
}

export async function prerender(data: Record<string, unknown>) {
  return await ssr(<App {...data} />);
}
