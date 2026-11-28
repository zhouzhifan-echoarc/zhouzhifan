import React, { useEffect, useState } from "react";
import { AppLink, navigate, usePathname } from "../router";
import { LogoMark } from "./Logo";

const navigation = [
  ["ABOUT / 关于我", "about"],
  ["DIRECTION / 能力", "direction"],
  ["WORK / 作品", "work"],
  ["CONTACT / 联系", "contact"]
];

export function Header({ inverse = false }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  function goToSection(id) {
    setMenuOpen(false);
    if (window.location.pathname === "/") {
      const target = document.getElementById(id);
      if (target) {
        window.scrollTo({
          top: Math.max(0, target.offsetTop - 74),
          behavior: "auto"
        });
        window.history.replaceState({}, "", `/#${id}`);
      }
      return;
    }
    navigate(`/#${id}`);
  }

  return (
    <header className={`site-header${inverse ? " site-header--inverse" : ""}`}>
      <div className="header-inner page-pad">
        <LogoMark inverse={inverse} />

        <nav className="desktop-nav" aria-label="主导航">
          {navigation.map(([label, id]) => (
            <a
              key={id}
              href={`/#${id}`}
              onClick={(event) => {
                event.preventDefault();
                goToSection(id);
              }}
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="header-status">
          <span className="status-dot" aria-hidden="true" />
          <span>OPEN TO WORK</span>
          <small>十堰 / 太原 · 2026</small>
        </div>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "关闭菜单" : "打开菜单"}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </div>

      <nav
        id="mobile-navigation"
        className={`mobile-nav${menuOpen ? " is-open" : ""}`}
        aria-label="移动端主导航"
      >
        {navigation.map(([label, id]) => (
          <a
            key={id}
            href={`/#${id}`}
            onClick={(event) => {
              event.preventDefault();
              goToSection(id);
            }}
          >
            {label}
          </a>
        ))}
        <AppLink to="/work/sound" onNavigate={() => setMenuOpen(false)}>
          声域无界 / CASE 01
        </AppLink>
        <AppLink to="/work/tide" onNavigate={() => setMenuOpen(false)}>
          潮起新纹 / CASE 02
        </AppLink>
        <AppLink to="/work/funcore" onNavigate={() => setMenuOpen(false)}>
          趣核 / CASE 03
        </AppLink>
      </nav>
    </header>
  );
}
