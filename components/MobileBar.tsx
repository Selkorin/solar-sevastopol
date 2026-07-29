import { MessageCircle, Phone } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";

export function MobileBar() {
  return (
    <aside className="mobile-bar" aria-label="Быстрые контакты">
      <a href={`tel:${site.phone}`}><Phone size={18}/>Позвонить</a>
      <a href={whatsappLink("Здравствуйте! Хочу получить расчёт солнечной станции.")} target="_blank" rel="noreferrer"><MessageCircle size={18}/>WhatsApp</a>
    </aside>
  );
}
