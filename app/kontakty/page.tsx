import type { Metadata } from "next";
import { Clock3, MapPin, MessageCircle, Phone } from "lucide-react";
import { LeadForm } from "@/components/LeadForm";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Контакты — солнечные станции в Крыму",
  description: "Связаться со «Свой Свет»: расчёт и монтаж солнечных станций в Севастополе и по Крыму. +7 978 947-45-93, ежедневно 09:00–20:00.",
  alternates: { canonical: "/kontakty/" },
};

export default function ContactsPage() {
  return <>
    <section className="section section--dark"><div className="container" style={{paddingTop: "45px"}}><div className="eyebrow">На связи каждый день</div><div className="section-head" style={{marginBottom: 0}}><div><h1 style={{fontFamily: "Unbounded Variable", fontSize: "clamp(42px, 7vw, 78px)", lineHeight: 1, letterSpacing: "-.06em", margin: "16px 0 0"}}>Обсудим ваш объект</h1></div><p>Для первого расчёта достаточно среднего счёта, адреса, фото крыши и списка приборов, которым нужен резерв.</p></div></div></section>
    <section className="section"><div className="container"><div className="package-grid">
      <a className="package-card" href={`tel:${site.phone}`}><Phone color="#f6a21e"/><h2 style={{fontFamily: "Unbounded Variable", fontSize: 20}}>Позвонить</h2><p>{site.phoneDisplay}</p><span className="text-link">Набрать номер</span></a>
      <a className="package-card" href={whatsappLink("Здравствуйте! Хочу рассчитать солнечную станцию.")} target="_blank" rel="noreferrer"><MessageCircle color="#f6a21e"/><h2 style={{fontFamily: "Unbounded Variable", fontSize: 20}}>WhatsApp</h2><p>Фото, документы и вопросы</p><span className="text-link">Открыть чат</span></a>
      <div className="package-card"><MapPin color="#f6a21e"/><h2 style={{fontFamily: "Unbounded Variable", fontSize: 20}}>География</h2><p>Севастополь, выезд по всему Крыму</p><span><Clock3 size={15} style={{verticalAlign: "middle", marginRight: 7}}/>{site.hours}</span></div>
    </div></div></section>
    <div className="lead-wrap" style={{paddingTop: "80px"}}><div className="container"><LeadForm/></div></div>
  </>;
}
