"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";

const menuItems = [
  { id: "01", label: "Home", href: "/", mark: "home" },
  { id: "02", label: "About me", href: "/about-me", mark: "about" },
  { id: "03", label: "Projects", href: "/projects", mark: "projects" },
  { id: "04", label: "Contact", href: "/contact", mark: "contact" },
] as const;

function MenuMark({ name }: { name: (typeof menuItems)[number]["mark"] }) {
  const props = {
    viewBox: "0 0 24 24",
    fill: "none",
    "aria-hidden": true as const,
    className: `nav-mark nav-mark-${name}`,
  };

  if (name === "home") {
    return (
      <svg {...props}>
        <path d="M4 9.2 12 4l8 5.2V20H4V9.2Z" />
        <path d="M10 20v-6h4v6" />
      </svg>
    );
  }

  if (name === "about") {
    return (
      <svg {...props}>
        <circle cx="12" cy="12" r="7.25" />
        <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
      </svg>
    );
  }

  if (name === "projects") {
    return (
      <svg {...props}>
        <rect x="4" y="4" width="6.2" height="6.2" />
        <rect x="13.8" y="4" width="6.2" height="6.2" />
        <rect x="4" y="13.8" width="6.2" height="6.2" />
        <rect x="13.8" y="13.8" width="6.2" height="6.2" />
      </svg>
    );
  }

  return (
    <svg {...props}>
      <path d="M6 18 18 6" />
      <path d="M9 6h9v9" />
    </svg>
  );
}

export default function Menu({
  id = "site-menu",
  open = true,
  setIsMenuOpen,
}: {
  id?: string;
  open?: boolean;
  setIsMenuOpen: (open: boolean) => void;
}) {
  const pathname = usePathname();

  return (
    <div className={`site-nav${open ? " is-open" : ""}`} aria-hidden={!open}>
      <button
        type="button"
        className="site-nav-scrim"
        aria-label="메뉴 닫기"
        tabIndex={-1}
        onClick={() => setIsMenuOpen(false)}
      />
      <nav
        id={id}
        className="site-nav-panel"
        aria-label="주요 메뉴"
        aria-hidden={!open}
      >
        <div className="site-nav-panel-inner">
          <ul className="site-nav-list">
            {menuItems.map((item, index) => {
              const current = pathname === item.href;
              return (
                <li
                  key={item.href}
                  className="site-nav-item"
                  style={{ ["--d" as string]: index }}
                >
                  <Link
                    href={item.href}
                    className="site-nav-link"
                    aria-current={current ? "page" : undefined}
                    tabIndex={open ? 0 : -1}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <span className="nav-index">{item.id}</span>
                    <MenuMark name={item.mark} />
                    <span className="nav-label">{item.label}</span>
                    <span className="nav-arrow" aria-hidden="true">
                      <svg viewBox="0 0 24 24">
                        <path d="M6 18 18 6" />
                        <path d="M9 6h9v9" />
                      </svg>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="site-nav-foot">
            <span>Youngfolio</span>
            <span>01 — 04</span>
          </p>
        </div>
      </nav>
    </div>
  );
}
