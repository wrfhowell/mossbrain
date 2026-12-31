import { useEffect } from "react";
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import AdminBar from "./components/AdminBar";
import { AuthProvider } from "./context/AuthContext";
import { PAGES } from "./lib/pages";
import BlankPage from "./pages/BlankPage";
import CanadaPage from "./pages/CanadaPage";
import ClinicalSafetyBrakesPage from "./pages/ClinicalSafetyBrakesPage";
import ClinicalWeightPRsPage from "./pages/ClinicalWeightPRsPage";
import ClinicalTheoryPage from "./pages/ClinicalTheoryPage";
import ClinicalValueFrontierPage from "./pages/ClinicalValueFrontierPage";
import ContactPage from "./pages/ContactPage";
import DesignPage from "./pages/DesignPage";
import EntryPage from "./pages/EntryPage";
import FusedGrpoPage from "./pages/FusedGrpoPage";
import HomePage from "./pages/HomePage";
import InterleavedTmiPage from "./pages/InterleavedTmiPage";
import MountainsPage from "./pages/MountainsPage";
import ProcessTracePage from "./pages/ProcessTracePage";
import ProjectsPage from "./pages/ProjectsPage";
import ResearchPage from "./pages/ResearchPage";
import RuralCanPage from "./pages/RuralCanPage";
import TeamsPage from "./pages/TeamsPage";
import ThoughtsPage from "./pages/ThoughtsPage";

// Pages with their own routes; the rest of PAGES fall back to the placeholder
const BUILT = new Set(["/thoughts", "/design", "/teams", "/research", "/contact", "/projects", "/mountains"]);

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <ScrollToTop />
        <AdminBar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/thoughts" element={<ThoughtsPage />} />
          <Route path="/log/:id" element={<EntryPage />} />
          <Route path="/design" element={<DesignPage />} />
          <Route path="/teams" element={<TeamsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/canada" element={<CanadaPage />} />
          <Route path="/mountains" element={<MountainsPage />} />
          <Route path="/mountains/climbing" element={<BlankPage />} />
          <Route path="/mountains/rescues" element={<BlankPage />} />
          <Route path="/research" element={<ResearchPage />} />
          <Route path="/research/clinical-weight-prs" element={<ClinicalWeightPRsPage />} />
          <Route path="/research/clinical-safety-brakes" element={<ClinicalSafetyBrakesPage />} />
          <Route path="/research/clinical-theory-building" element={<ClinicalTheoryPage />} />
          <Route path="/research/ruralcan-liveops" element={<RuralCanPage />} />
          <Route path="/research/clinical-value-frontier" element={<ClinicalValueFrontierPage />} />
          <Route path="/research/interleaved-tmi-deid" element={<InterleavedTmiPage />} />
          <Route path="/research/process-trace-multilingual" element={<ProcessTracePage />} />
          <Route path="/research/fused-grpo-systems" element={<FusedGrpoPage />} />
          {PAGES.filter((p) => !BUILT.has(p.path)).map((p) => (
            <Route key={p.path} path={p.path} element={<BlankPage />} />
          ))}
          <Route path="*" element={<BlankPage />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
