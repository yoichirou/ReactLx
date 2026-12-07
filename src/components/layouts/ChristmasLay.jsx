import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import "./ChristmasLay.css";

function ChristmasNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="christmas-nav">
      <div className="christmas-nav__lights" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>

      <div className="christmas-nav__inner">
        <Link
          to="/"
          className="christmas-nav__brand"
          onClick={() => setMenuOpen(false)}
        >
          <span className="christmas-nav__icon" aria-hidden="true">
            🎄
          </span>
          <span className="christmas-nav__title">Natal 2026</span>
        </Link>

        <button
          type="button"
          className="christmas-nav__toggle"
          aria-expanded={menuOpen}
          aria-label="Abrir ou fechar menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav
          className={`christmas-nav__links ${menuOpen ? "is-open" : ""}`}
          aria-label="Menu principal"
        >
          <NavLink
            to="/"
            end
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              `christmas-nav__link ${isActive ? "is-active" : ""}`
            }
          >
            Início
          </NavLink>
          
        </nav>
      </div>
    </header>
  );
}

function ChristmasFooter() {
  return (
    <footer className="christmas-footer">
      <div className="christmas-footer__inner">
        <div className="christmas-footer__brand">
          <span className="christmas-footer__icon" aria-hidden="true">
            ❄️
          </span>
          <span className="christmas-footer__text">
            Boas Festas &amp; Feliz Natal 2026
          </span>
        </div>        
      </div>
    </footer>
  );
}

export default function ChristmasLay() {
  
  return (
    <div className="christmas-layout bg-natal-animado">
      <ChristmasNavbar />
      <main className="christmas-layout__content">
        <Outlet />
      </main>
      <ChristmasFooter />
    </div>
  );
}