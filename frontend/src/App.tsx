import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import LandingPage from "./pages/LandingPage";
import StudiesPage from "./pages/StudiesPage";
import AboutPage from "./pages/AboutPage";
import NewsPage from "./pages/NewsPage";
import PostPage from "./pages/PostPage";
import ContactPage from "./pages/ContactPage";
import { SERIES } from "./data/series";
import SeriesPage from "./pages/SeriesPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App() {
  return (
    <BrowserRouter
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <div className="app">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            {SERIES.map((s) => (
              <Route
                key={s.slug}
                path={`/${s.slug}`}
                element={<SeriesPage key={s.slug} series={s} />}
              />
            ))}
            <Route path="/about" element={<AboutPage />} />
            <Route path="/studies" element={<StudiesPage />} />
            <Route path="/news" element={<NewsPage />} />
            <Route path="/news/:slug" element={<PostPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
          <footer className="site-footer">
            <p>All rights reserved © {new Date().getFullYear()} Maite Cascón</p>
          </footer>
        </main>
      </div>
    </BrowserRouter>
  );
}
