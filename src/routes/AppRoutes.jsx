// Handles all application routing
// Uses nested routing for layout

import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import Home from "../pages/Home";
const About = lazy(() => import("../pages/About"));
const Projects = lazy(() => import("../pages/Projects"));
const Skills = lazy(() => import("../pages/Skills"));
const Contact = lazy(() => import("../pages/Contact"));
const Layout = lazy(() => import("../components/layout/Layout"));
import ScrollToTop from "../components/ScrollToTop";

const AppRoutes = () => {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<div className="text-center mt-5">
        Loading...
      </div>}>
        <Routes>
          {/* Layout wraps all pages */}
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="skills" element={<Skills />} />
            <Route path="projects" element={<Projects />} />
            <Route path="contact" element={<Contact />} />
          </Route>
        </Routes>
      </Suspense>

    </>
  );
};

export default AppRoutes;