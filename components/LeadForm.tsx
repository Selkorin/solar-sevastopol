"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { whatsappLink } from "@/lib/site";

export function LeadForm({ title = "Получите точный расчёт за 1 день" }: { title?: string }) {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const phone = String(form.get("phone") || "");
    const message = `Здравствуйте! Меня зовут ${name}. Хочу получить расчёт солнечной станции. Телефон для связи: ${phone}.`;
    setSent(true);
    window.open(whatsappLink(message), "_blank", "noopener,noreferrer");
  }

  return (
    <div className="lead-card" id="lead">
      <div>
        <div className="eyebrow"><CheckCircle2 size={16}/> Бесплатно и без обязательств</div>
        <h2>{title}</h2>
        <p>Зададим несколько вопросов, предложим 2–3 комплектации и зафиксируем итоговую стоимость до начала работ.</p>
      </div>
      <form onSubmit={submit}>
        <label><span>Ваше имя</span><input name="name" placeholder="Например, Алексей" required autoComplete="name"/></label>
        <label><span>Телефон</span><input name="phone" type="tel" placeholder="+7 978 000-00-00" required autoComplete="tel"/></label>
        <button className="button button--light" type="submit">{sent ? "Открываем WhatsApp" : "Получить расчёт"}<ArrowRight size={18}/></button>
        <small>Нажимая кнопку, вы соглашаетесь с <a href="/politika/">политикой конфиденциальности</a>.</small>
      </form>
    </div>
  );
}
