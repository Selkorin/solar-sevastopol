import { Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { nav, site } from "@/lib/site";

export function Header() {
  return (
    <header className="site-header">
      <div className="container header__inner">
        <Logo />
        <nav className="nav" aria-label="Основная навигация">
          {nav.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
        </nav>
        <div className="header__actions">
          <a className="header__phone" href={`tel:${site.phone}`}>
            <Phone size={17} aria-hidden="true" />
            <span>{site.phoneDisplay}</span>
          </a>
          <a className="button button--small" href="/#lead">Получить расчёт</a>
        </div>
        <details className="mobile-menu">
          <summary aria-label="Открыть меню"><Menu className="menu-open"/><X className="menu-close"/></summary>
          <div className="mobile-menu__panel">
            {nav.map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}
            <a className="button" href={`tel:${site.phone}`}>Позвонить {site.phoneDisplay}</a>
          </div>
        </details>
      </div>
    </header>
  );
}
