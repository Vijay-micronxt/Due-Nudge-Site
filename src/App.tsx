import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import SiteLayout from "./components/SiteLayout";
import HomePage from "./pages/HomePage";

const pages = [
  { path: "/", title: "Home" },
  { path: "/features", title: "Features" },
  { path: "/integrations", title: "Integrations" },
  { path: "/how-it-works", title: "How it works" },
  { path: "/whatsapp", title: "WhatsApp" },
  { path: "/security", title: "Security" },
  { path: "/pricing", title: "Pricing" },
  { path: "/demo", title: "Book a demo" },
  { path: "/about", title: "About" },
  { path: "/contact", title: "Contact" },
  { path: "/privacy", title: "Privacy" },
  { path: "/terms", title: "Terms" },
];

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div className="mx-auto flex min-h-[32rem] max-w-content items-start px-5 py-20 sm:px-8 sm:py-28">
      <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
        {title}
      </h1>
    </div>
  );
}

function RouteTitle() {
  const { pathname } = useLocation();

  useEffect(() => {
    const page = pages.find((candidate) => candidate.path === pathname);
    document.title = page ? `${page.title} | Due Nudge` : "Due Nudge";
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <RouteTitle />
      <Routes>
        <Route element={<SiteLayout />}>
          <Route element={<HomePage />} path="/" />
          {pages
            .filter(({ path }) => path !== "/")
            .map(({ path, title }) => (
            <Route element={<PlaceholderPage title={title} />} key={path} path={path} />
            ))}
          <Route element={<Navigate replace to="/" />} path="*" />
        </Route>
      </Routes>
    </>
  );
}
