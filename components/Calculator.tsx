"use client";

import { useMemo, useState } from "react";
import { ArrowRight, BatteryCharging, CircleGauge, PiggyBank, SunMedium } from "lucide-react";
import { whatsappLink } from "@/lib/site";

const rub = new Intl.NumberFormat("ru-RU", { maximumFractionDigits: 0 });

export function Calculator({ compact = false }: { compact?: boolean }) {
  const [bill, setBill] = useState(8000);
  const [backup, setBackup] = useState(true);
  const result = useMemo(() => {
    const consumption = Math.round(bill / 6.5);
    const power = Math.max(3, Math.min(20, Math.round(consumption / 125)));
    const base = 110000 + power * 65000;
    const price = backup ? base + 120000 + power * 45000 : base;
    const saved = Math.round(bill * (backup ? 0.62 : 0.72));
    const payback = (price / Math.max(1, saved * 12)).toFixed(1).replace(".", ",");
    return { consumption, power, price, saved, payback };
  }, [bill, backup]);

  const message = `Здравствуйте! Нужен точный расчёт станции. Счёт: ${rub.format(bill)} ₽/мес., рекомендованная мощность: ${result.power} кВт, формат: ${backup ? "гибрид с аккумулятором" : "сетевая станция"}.`;

  if (compact) {
    return (
      <div className="hero-calc glass-card">
        <div className="eyebrow"><CircleGauge size={15}/> Быстрый расчёт</div>
        <label htmlFor="hero-bill">Ваш счёт за свет в месяц</label>
        <div className="range-value"><strong>{rub.format(bill)} ₽</strong><span>в месяц</span></div>
        <input id="hero-bill" type="range" min="2000" max="30000" step="1000" value={bill} onChange={(e) => setBill(Number(e.target.value))}/>
        <div className="hero-calc__result">
          <span>Подойдёт станция</span>
          <strong>≈ {result.power} кВт</strong>
        </div>
        <a className="button button--wide" href="#calculator">Посмотреть расчёт <ArrowRight size={18}/></a>
        <small>Расчёт предварительный, точная смета — после проверки объекта.</small>
      </div>
    );
  }

  return (
    <div className="calculator-card">
      <div className="calculator__controls">
        <div className="eyebrow eyebrow--dark"><SunMedium size={16}/> Калькулятор станции</div>
        <h3>Сколько вы платите за электричество?</h3>
        <p>Оценим мощность, бюджет и экономию за минуту.</p>
        <label htmlFor="bill">Средний счёт в месяц</label>
        <div className="calculator__bill">{rub.format(bill)} <small>₽/мес.</small></div>
        <input id="bill" type="range" min="2000" max="30000" step="1000" value={bill} onChange={(e) => setBill(Number(e.target.value))}/>
        <div className="range-labels"><span>2 000 ₽</span><span>30 000 ₽</span></div>
        <fieldset className="segment" aria-label="Тип станции">
          <button type="button" className={!backup ? "active" : ""} onClick={() => setBackup(false)}>Снижение счетов</button>
          <button type="button" className={backup ? "active" : ""} onClick={() => setBackup(true)}>Свет при отключениях</button>
        </fieldset>
      </div>
      <div className="calculator__result">
        <p className="calculator__kicker">Предварительная конфигурация</p>
        <div className="calculator__power"><span>Солнечная станция</span><strong>{result.power} <small>кВт</small></strong></div>
        <div className="result-grid">
          <div><BatteryCharging/><span>Формат</span><strong>{backup ? "Гибридная" : "Сетевая"}</strong></div>
          <div><PiggyBank/><span>Экономия</span><strong>≈ {rub.format(result.saved)} ₽/мес.</strong></div>
          <div><CircleGauge/><span>Бюджет</span><strong>от {rub.format(result.price)} ₽</strong></div>
          <div><SunMedium/><span>Окупаемость</span><strong>≈ {result.payback} года</strong></div>
        </div>
        <a className="button button--wide button--dark" href={whatsappLink(message)} target="_blank" rel="noreferrer">Получить точную смету <ArrowRight size={18}/></a>
        <p className="microcopy">Без спама и навязчивых звонков. Проверим нагрузку, крышу и резерв — затем зафиксируем смету в договоре.</p>
      </div>
    </div>
  );
}
