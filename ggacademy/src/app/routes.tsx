import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { FrenchBacPage } from "./pages/FrenchBacPage";
import { TunisianBacPage } from "./pages/TunisianBacPage";
import { LanguagesPage } from "./pages/LanguagesPage";
import { ResultsPage } from "./pages/ResultsPage";
import { ContactPage } from "./pages/ContactPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: "about", Component: AboutPage },
      { path: "french-bac", Component: FrenchBacPage },
      { path: "tunisian-bac", Component: TunisianBacPage },
      { path: "languages", Component: LanguagesPage },
      { path: "results", Component: ResultsPage },
      { path: "contact", Component: ContactPage },
    ],
  },
]);
