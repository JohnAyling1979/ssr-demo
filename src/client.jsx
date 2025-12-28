import { hydrateRoot } from "react-dom/client";
import AppShell from "./AppShell.js";
import { routes } from "./pageMap.js";

const Page = routes[window.__PAGE__];

hydrateRoot(
  document.getElementById("root"),
  <AppShell Page={Page} />
);
