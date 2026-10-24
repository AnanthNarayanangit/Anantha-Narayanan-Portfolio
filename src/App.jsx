import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import ScrollProgress from "./components/ScrollProgress.jsx";
import Home from "./pages/Home.jsx";
import ExperienceDetail from "./pages/ExperienceDetail.jsx";
import ProjectDetail from "./pages/ProjectDetail.jsx";
import CertificationDetail from "./pages/CertificationDetail.jsx";
import AchievementDetail from "./pages/AchievementDetail.jsx";
import NotFound from "./pages/NotFound.jsx";

export default function App() {
  const location = useLocation();

  return (
    // `isolate` forces this wrapper to be its own stacking context, so its own
    // bg-ink background is an unambiguous bottom layer and never paints over
    // the fixed .archive-backdrop grid (a `position:relative` element without
    // an explicit z-index is still "positioned" and can otherwise race with
    // negative z-index children for paint order).
    <div className="relative isolate flex min-h-screen flex-col bg-ink">
      <div className="archive-backdrop" aria-hidden="true" />
      <ScrollProgress />
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/experience/:slug" element={<ExperienceDetail />} />
            <Route path="/projects/:slug" element={<ProjectDetail />} />
            <Route path="/certifications/:slug" element={<CertificationDetail />} />
            <Route path="/achievements/:slug" element={<AchievementDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  );
}
