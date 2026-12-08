import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router";
import Background from "./components/Background";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import { useScrollOnNavigate, useSmoothScroll } from "./lib/scroll";

// Secondary pages are code-split so the home page stays light.
const ServicesIndex = lazy(() => import("./pages/ServicesIndex"));
const ServicePage = lazy(() => import("./pages/ServicePage"));
const InsightsIndex = lazy(() => import("./pages/InsightsIndex"));
const Article = lazy(() => import("./pages/Article"));
const NotFound = lazy(() => import("./pages/NotFound"));

export default function App() {
  useSmoothScroll();
  useScrollOnNavigate();

  return (
    <>
      <Background />
      <Header />
      <main>
        <Suspense fallback={<div className="page-loading" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<ServicesIndex />} />
            <Route path="/services/:slug" element={<ServicePage />} />
            <Route path="/insights" element={<InsightsIndex />} />
            <Route path="/insights/:slug" element={<Article />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
