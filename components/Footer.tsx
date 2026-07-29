import { ArrowUpRight, Clock3, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { nav, site, whatsappLink } from "@/lib/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo inverse />
          <p>Комплектуем и устанавливаем автономные, гибридные и сетевые станции под ключ в Севастополе и по всему Крыму.</p>
        </div>
        <div>
          <h2>Навигация</h2>
          <div className="footer__links">{nav.slice(0, 4).map((item) => <a href={item.href} key={item.href}>{item.label}</a>)}</div>
        </div>
        <div>
          <h2>Контакты</h2>
          <div className="footer__contacts">
            <a href={`tel:${site.phone}`}><Phone size={17}/>{site.phoneDisplay}</a>
            <span><MapPin size={17}/>{site.city}, выезд по Крыму</span>
            <span><Clock3 size={17}/>{site.hours}</span>
            <a href={whatsappLink("Здравствуйте! Хочу рассчитать солнечную станцию.")} target="_blank" rel="noreferrer">Написать в WhatsApp <ArrowUpRight size={16}/></a>
          </div>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} Свой Свет</span>
        <a href="/politika/">Политика конфиденциальности</a>
        <span>Предварительные цены уточняются после расчёта объекта</span>
      </div>
    </footer>
  );
}
