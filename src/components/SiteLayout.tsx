import { useState } from "react";
import { BellRing, Check, ChevronDown, Menu, X } from "lucide-react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { Button } from "./ui";
import { integrationGroups } from "../config/site";

const navigation = [
  { label: "Integrations", to: "/integrations" },
  { label: "How it works", to: "/how-it-works" },
  { label: "Pricing", to: "/pricing" },
  { label: "Security", to: "/security" },
];

const featureSections = [
  { label: "Automated reminders", id: "automated-reminders" },
  { label: "WhatsApp & email", id: "whatsapp-email" },
  { label: "Payment links", id: "payment-links" },
  { label: "Replies & promises", id: "replies-promises" },
  { label: "Approvals & control", id: "approvals-control" },
  { label: "Reports", id: "reports" },
  { label: "Integrations", id: "integrations" },
];

const footerGroups = [
  {
    title: "Product",
    links: [
      { label: "Features", to: "/features" },
      { label: "How it works", to: "/how-it-works" },
      { label: "Pricing", to: "/pricing" },
      { label: "Security", to: "/security" },
    ],
  },
  {
    title: "Integrations",
    links: [],
  },
  {
    title: "Company",
    links: [
      { label: "About", to: "/about" },
      { label: "Contact", to: "/contact" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy", to: "/privacy" },
      { label: "Terms", to: "/terms" },
    ],
  },
];

function Wordmark() {
  return (
    <Link
      aria-label="Due Nudge home"
      className="inline-flex min-h-11 items-center gap-2 text-lg font-semibold tracking-tight text-ink"
      to="/"
    >
      <span className="relative inline-flex size-8 items-center justify-center rounded bg-blue-50 text-brand">
        <BellRing aria-hidden="true" className="size-[18px]" strokeWidth={2} />
        <Check
          aria-hidden="true"
          className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full bg-white text-green"
          strokeWidth={3}
        />
      </span>
      Due Nudge
    </Link>
  );
}

function FeaturesDropdown({
  compact = false,
  onNavigate,
}: {
  compact?: boolean;
  onNavigate?: () => void;
}) {
  const { pathname } = useLocation();

  function closeMenu(event: React.MouseEvent<HTMLAnchorElement>) {
    event.currentTarget.closest("details")?.removeAttribute("open");
    onNavigate?.();
  }

  return (
    <details className={`group ${compact ? "" : "relative"}`}>
      <summary
        className={`flex min-h-11 cursor-pointer list-none items-center gap-2 rounded text-sm font-medium hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&::-webkit-details-marker]:hidden ${
          compact
            ? `px-3 py-3 ${pathname === "/features" ? "text-brand" : "text-ink"}`
            : `px-2 ${pathname === "/features" ? "text-brand" : "text-secondary"}`
        }`}
      >
        Features
        <ChevronDown
          aria-hidden="true"
          className="size-4 transition-transform group-open:rotate-180"
        />
      </summary>
      <ul
        className={`z-30 rounded border border-line bg-white p-2 shadow-subtle ${
          compact
            ? "ml-3 mt-1 space-y-1"
            : "absolute left-0 top-full mt-1 min-w-64 space-y-1"
        }`}
      >
        <li>
          <Link
            className="flex min-h-11 items-center rounded px-3 text-sm text-secondary hover:bg-grey hover:text-brand"
            onClick={closeMenu}
            to="/features"
          >
            All features
          </Link>
        </li>
        {featureSections.map(({ label, id }) => (
          <li key={id}>
            <Link
              className="flex min-h-11 items-center rounded px-3 text-sm text-secondary hover:bg-grey hover:text-brand"
              onClick={closeMenu}
              to={`/features#${id}`}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-white">
      <div className="mx-auto flex min-h-16 max-w-content items-center justify-between gap-5 px-5 sm:px-8">
        <Wordmark />
        <nav aria-label="Main navigation" className="hidden items-center gap-4 lg:flex">
          <FeaturesDropdown />
          {navigation.map((item) => (
            <NavLink
              className={({ isActive }) =>
                `inline-flex min-h-11 items-center px-2 text-sm transition-colors hover:text-brand ${isActive ? "font-semibold text-brand" : "text-secondary"}`
              }
              key={item.to}
              to={item.to}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden items-center gap-5 lg:flex">
          <a
            className="inline-flex min-h-11 items-center text-sm font-medium text-secondary hover:text-brand"
            href="https://main.d1akbqgee68xji.amplifyapp.com"
          >
            Sign in
          </a>
          <Button to="/demo">Book a demo</Button>
        </div>
        <button
          aria-controls="mobile-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className="inline-flex size-11 items-center justify-center rounded text-ink hover:bg-grey focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand lg:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="mobile-nav-panel border-t border-line bg-white px-5 py-4 shadow-subtle lg:hidden"
          id="mobile-navigation"
        >
          <div className="mx-auto flex max-w-content flex-col gap-1">
            <FeaturesDropdown compact onNavigate={closeMenu} />
            {navigation.map((item) => (
              <NavLink
                className={({ isActive }) =>
                  `flex min-h-11 items-center rounded px-3 text-sm font-medium hover:bg-grey ${isActive ? "text-brand" : "text-ink"}`
                }
                key={item.to}
                onClick={closeMenu}
                to={item.to}
              >
                {item.label}
              </NavLink>
            ))}
            <a
              className="flex min-h-11 items-center rounded px-3 text-sm font-medium text-secondary hover:bg-grey"
              href="https://main.d1akbqgee68xji.amplifyapp.com"
            >
              Sign in
            </a>
            <Button className="mt-2 w-full" onClick={closeMenu} to="/demo">
              Book a demo
            </Button>
          </div>
        </nav>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto max-w-content px-5 py-12 sm:px-8">
        <div className="mb-10 grid grid-cols-2 gap-8 sm:grid-cols-4">
          {footerGroups.map((group) => (
            <section aria-label={group.title} key={group.title}>
              <h2 className="mb-4 text-sm font-semibold text-ink">{group.title}</h2>
              {group.title === "Integrations" ? (
                <div className="space-y-4">
                  {integrationGroups.map(({ title, systems }) => (
                    <div key={title}>
                      <h3 className="mb-1 text-xs font-semibold text-ink">{title}</h3>
                      <ul className="space-y-1">
                        {systems.map(({ name }) => (
                          <li className="text-xs leading-relaxed text-secondary" key={name}>
                            {name}
                          </li>
                        ))}
                      </ul>
                      {title === "Custom / in-house ERP" && (
                        <p className="mt-1 text-xs text-secondary">
                          Via API or scheduled export.
                        </p>
                      )}
                    </div>
                  ))}
                  <Link
                    className="inline-flex min-h-11 items-center text-sm font-semibold text-brand hover:text-brand-hover"
                    to="/integrations"
                  >
                    See integration options
                  </Link>
                </div>
              ) : (
                <ul className="space-y-3">
                  {group.links.map((item) => (
                    <li key={item.to}>
                      <Link
                        className="inline-flex min-h-11 items-center text-sm text-secondary hover:text-brand"
                        to={item.to}
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
        <div className="flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <Wordmark />
          <p className="text-sm text-secondary">
            Connects with your ERP or accounting system
          </p>
          <p className="text-sm text-secondary">© Due Nudge</p>
        </div>
      </div>
    </footer>
  );
}

export default function SiteLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
