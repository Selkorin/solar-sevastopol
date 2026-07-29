import Image from "next/image";
import {
  ArrowRight, BatteryCharging, CheckCircle2, ClipboardCheck, FileSignature,
  HardHat, MapPin, PackageCheck, PhoneCall, PlugZap, ShieldCheck, SunMedium,
  Wrench, Zap,
} from "lucide-react";
import { Calculator } from "@/components/Calculator";
import { LeadForm } from "@/components/LeadForm";
import { HeroVideoBackground } from "@/components/HeroVideoBackground";
import { articles } from "@/lib/articles";
import { site, whatsappLink } from "@/lib/site";

const solutions = [
  {
    tag: "Автономность",
    title: "Гибридная станция",
    text: "Панели днём питают дом и заряжают LiFePO₄-аккумулятор. При отключении сеть исчезает — свет остаётся.",
    image: "/images/svet-pri-otklyuchenii-gibridnaya-stanciya-krym.webp",
    alt: "Дом с гибридной солнечной станцией со светом во время отключения в Крыму",
    href: "/gibridnye-stancii-s-akkumulyatorami/",
  },
  {
    tag: "Экономия",
    title: "Сетевая станция",
    text: "Снижает дневное потребление из сети. Подходит домам, отелям, магазинам и СТО с постоянной нагрузкой.",
    image: "/images/monokristallicheskie-solnechnye-paneli-550vt.webp",
    alt: "Монокристаллическая солнечная панель крупным планом",
    href: "/solnechnye-elektrostancii/",
  },
  {
    tag: "Бизнес",
    title: "Гостевой дом",
    text: "Стабильный свет для номеров, насосов, холодильников и Wi‑Fi — даже когда у соседей отключение.",
    image: "/images/solnechnaya-stanciya-gostevoy-dom-krym.webp",
    alt: "Солнечная станция на крыше гостевого дома с бассейном в Крыму",
    href: "/dlya-gostevyh-domov/",
  },
];

const process = [
  { icon: PhoneCall, title: "Заявка и вопросы", text: "Узнаём ваш счёт, нагрузку, адрес и что должно работать при отключении." },
  { icon: ClipboardCheck, title: "Расчёт и 2–3 варианта", text: "Сравниваем комплектации по цене, мощности и уровню автономности." },
  { icon: FileSignature, title: "Договор и оплата", text: "Фиксируем состав станции, сроки, стоимость и гарантийные обязательства." },
  { icon: PackageCheck, title: "Закупка и доставка", text: "Заказываем совместимое оборудование и привозим комплект на объект." },
  { icon: HardHat, title: "Монтаж и запуск", text: "Бригада устанавливает станцию, проверяет защиту и показывает мониторинг." },
];

const packages = [
  {
    name: "Резерв",
    for: "Дача, квартира, небольшой дом",
    power: "3 кВт",
    battery: "5 кВт·ч LiFePO₄",
    includes: ["Свет, интернет, холодильник", "Автопереход на аккумулятор", "Удалённый мониторинг"],
    price: "от 390 000 ₽",
    image: "/images/komplekt-rezerv-solnechnaya-stanciya-krym.webp",
    alt: "Компактная солнечная станция Резерв на крыше небольшого дома в Крыму",
  },
  {
    name: "Дом",
    for: "Частный дом для круглогодичного проживания",
    power: "5 кВт",
    battery: "10 кВт·ч LiFePO₄",
    includes: ["Основные линии дома", "Панели + гибридный инвертор", "Монтаж и пусконаладка"],
    price: "от 690 000 ₽",
    image: "/images/komplekt-dom-solnechnaya-stanciya-krym.webp",
    alt: "Солнечная станция Дом с гибридным инвертором и аккумуляторами в Крыму",
    featured: true,
  },
  {
    name: "Автономия",
    for: "Большой дом, отель или малый бизнес",
    power: "10 кВт",
    battery: "20 кВт·ч LiFePO₄",
    includes: ["Мощная резервная группа", "Масштабируемые аккумуляторы", "Приоритетные сценарии нагрузки"],
    price: "от 1 190 000 ₽",
    image: "/images/komplekt-avtonomiya-solnechnaya-stanciya-krym.webp",
    alt: "Мощная автономная солнечная станция на большой вилле у моря в Крыму",
  },
];

const crimeaCities = [
  { name: "Евпатория", slug: "evpatoriya" },
  { name: "Бахчисарай", slug: "bahchisaray", labelLeft: true },
  { name: "Севастополь", slug: "sevastopol", labelLeft: true },
  { name: "Симферополь", slug: "simferopol" },
  { name: "Ялта", slug: "yalta", labelLeft: true },
  { name: "Алушта", slug: "alushta" },
  { name: "Феодосия", slug: "feodosiya" },
  { name: "Керчь", slug: "kerch", labelLeft: true },
];

const faqs = [
  { q: "Сколько стоит автономная солнечная станция для дома в Крыму?", a: "Ориентир для гибридной станции — от 390 000 ₽ за резервную систему 3 кВт и от 690 000 ₽ за домашнюю систему 5 кВт с аккумулятором. Итог зависит от ёмкости АКБ, крыши, длины трасс и состава резервной группы. Точную смету готовим после короткого опроса и проверки объекта." },
  { q: "Будет ли свет во время отключения электричества?", a: "Да, если установлена гибридная станция с аккумулятором и выделена резервная группа потребителей. Инвертор автоматически переключит питание. Сетевая станция без аккумулятора из соображений безопасности при отключении сети тоже выключается." },
  { q: "За сколько дней можно установить станцию?", a: "Типовой монтаж занимает 1–3 дня после доставки оборудования и подготовки объекта. До начала работ в договоре фиксируем комплектацию, цену и плановый срок." },
  { q: "Что значит «честные киловатты»?", a: "Мы отдельно указываем мощность панелей, инвертора и полезную ёмкость аккумуляторов. Если в смете написано 5 кВт панелей, это фактически установленная мощность массива, а не только номинал инвертора." },
  { q: "Кто отвечает за оборудование и работу монтажников?", a: "Клиент заключает один договор со «Свой Свет». Мы комплектуем станцию, организуем доставку, привлекаем монтажную бригаду и отвечаем за согласованный результат и гарантийные обязательства по договору." },
  { q: "Вы работаете только в Севастополе?", a: "База находится в Севастополе, но расчёт, доставка и монтаж доступны по всему Крыму: в Симферополе, Ялте, Алуште, Евпатории, Феодосии, Керчи, Бахчисарае и других населённых пунктах." },
];

export default function Home() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
  };

  return (
    <>
      <section className="hero">
        <HeroVideoBackground />
        <div className="container hero__inner">
          <div className="hero__copy">
            <div className="eyebrow"><SunMedium size={16}/> Севастополь · весь Крым</div>
            <h1>Свой свет.<br/><span>Свои правила.</span></h1>
            <p className="hero__lead">Готовая солнечная станция для вашего дома: расчёт, оборудование, доставка, монтаж и запуск — по одному договору.</p>
            <div className="hero__actions">
              <a className="button" href="#calculator">Рассчитать станцию <ArrowRight size={18}/></a>
              <a className="button button--ghost" href={whatsappLink("Здравствуйте! Хочу обсудить автономную солнечную станцию.")} target="_blank" rel="noreferrer">Задать вопрос</a>
            </div>
            <div className="hero__proof">
              <div><strong>1 день</strong><span>на предварительную смету</span></div>
              <div><strong>1–3 дня</strong><span>типовой монтаж</span></div>
              <div><strong>1 договор</strong><span>за весь результат</span></div>
            </div>
          </div>
          <Calculator compact />
        </div>
      </section>

      <section className="fact-strip" aria-label="Преимущества">
        <div className="container fact-strip__grid">
          <div className="fact"><strong>до 70%</strong><span>снижение расходов на дневное потребление</span></div>
          <div className="fact"><strong>LiFePO₄</strong><span>безопасные долговечные аккумуляторы</span></div>
          <div className="fact"><strong>25 лет</strong><span>расчётный срок службы солнечных панелей</span></div>
          <div className="fact"><strong>24/7</strong><span>автоматический резерв без ручного запуска</span></div>
        </div>
      </section>

      <section className="section" id="solutions">
        <div className="container">
          <div className="section-head">
            <div><div className="eyebrow eyebrow--dark">Решения под задачу</div><h2>Не продаём коробки.<br/>Собираем систему.</h2></div>
            <p>Сначала определяем, что именно должно работать и сколько часов. Потом подбираем панели, инвертор, аккумуляторы, защиту и крепления как единое решение.</p>
          </div>
          <div className="solution-grid">
            {solutions.map((item) => (
              <article className="solution-card" key={item.title}>
                <div className="solution-card__media"><Image src={item.image} alt={item.alt} fill sizes="(max-width: 820px) 100vw, 33vw" /></div>
                <div className="solution-card__content">
                  <span className="solution-card__tag">{item.tag}</span>
                  <h3>{item.title}</h3><p>{item.text}</p>
                  <a className="text-link" href={item.href}>Подробнее <ArrowRight size={17}/></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sand" id="calculator">
        <div className="container">
          <div className="section-head">
            <div><div className="eyebrow eyebrow--dark">Смета за минуту</div><h2>Посчитайте порядок цены и экономию</h2></div>
            <p>Калькулятор даёт ориентир. Точный проект учитывает профиль потребления, затенение, материал крыши и нужное время резерва.</p>
          </div>
          <Calculator />
        </div>
      </section>

      <section className="section">
        <div className="container honest-grid">
          <div className="honest-visual">
            <Image src="/images/gibridnyy-invertor-akkumulyatory-lifepo4.webp" alt="Гибридный инвертор с аккумуляторами LiFePO4 — аккуратный монтаж" fill sizes="(max-width: 820px) 100vw, 42vw" />
            <div className="honest-visual__badge"><strong>5 + 10</strong><span>5 кВт панелей + 10 кВт·ч полезного запаса энергии</span></div>
          </div>
          <div className="honest-copy">
            <div className="eyebrow eyebrow--dark">Честные киловатты</div>
            <h2>В смете видно, за что вы платите</h2>
            <p>«Станция 5 кВт» иногда означает только инвертор 5 кВт, хотя панелей установлено меньше. Мы показываем три отдельные цифры: панели, инвертор и полезную ёмкость аккумулятора.</p>
            <div className="compare">
              <div className="compare__card"><span>Непрозрачное предложение</span><strong>«СЭС 5 кВт»</strong></div>
              <div className="compare__card compare__card--good"><span>Смета «Свой Свет»</span><strong>5 / 5 / 10</strong></div>
            </div>
            <ul className="check-list">
              <li><CheckCircle2 size={19}/>Модели и количество каждой позиции — до оплаты</li>
              <li><CheckCircle2 size={19}/>Совместимость оборудования проверена в одной схеме</li>
              <li><CheckCircle2 size={19}/>Стоимость комплекта и монтажа фиксируется договором</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section section--dark" id="process">
        <div className="container">
          <div className="section-head">
            <div><div className="eyebrow">От заявки до первого ватта</div><h2>Один договор.<br/>Одна ответственность.</h2></div>
            <p>Не нужно отдельно искать поставщика, электрика и кровельщиков. Вы получаете согласованный результат под ключ.</p>
          </div>
          <div className="process-grid">
            {process.map((item, index) => {
              const Icon = item.icon;
              return <article className="process-card" key={item.title}><span className="process-card__num">0{index + 1}</span><Icon size={29}/><h3>{item.title}</h3><p>{item.text}</p></article>;
            })}
          </div>
        </div>
      </section>

      <section className="section section--soft" id="geo">
        <div className="container geo-grid">
          <div className="map-card">
            <Image className="map-card__image" src="/images/karta-kryma-solnechnaya-energetika.webp" alt="Топографическая карта Крыма с географией выезда на монтаж солнечных электростанций" fill sizes="(max-width: 820px) 100vw, 50vw" />
            <span className="map-card__atmosphere" aria-hidden="true" />
            <span className="map-card__cities" aria-hidden="true">
              {crimeaCities.map((city) => (
                <span className={`map-point map-point--${city.slug} ${city.labelLeft ? "map-point--label-left" : ""}`} key={city.slug}>
                  <span className="map-point__dot" />
                  <span className="map-point__label">{city.name}</span>
                </span>
              ))}
            </span>
          </div>
          <div className="geo-copy">
            <div className="eyebrow eyebrow--dark"><MapPin size={16}/> Выезд по всему Крыму</div>
            <h2>Учитываем ваш дом, крышу и солнце</h2>
            <p>«Свой Свет» базируется в Севастополе и устанавливает солнечные электростанции по всему Крыму. Предварительную смету готовим в день обращения, типовой монтаж занимает 1–3 дня.</p>
            <div className="city-links">
              <a href="/sevastopol/">Севастополь</a><a href="/simferopol/">Симферополь</a><a href="/yalta/">Ялта</a><a href="/alushta/">Алушта</a><a href="/evpatoriya/">Евпатория</a><a href="/feodosiya/">Феодосия</a><a href="/kerch/">Керчь</a><a href="/bahchisaray/">Бахчисарай</a>
            </div>
            <div className="geo-note"><MapPin size={20}/><span>Перед расчётом проверяем тени, ориентацию ската, состояние кровли и расстояние до инвертора — это напрямую влияет на смету.</span></div>
          </div>
        </div>
      </section>

      <section className="section" id="packages">
        <div className="container">
          <div className="section-head">
            <div><div className="eyebrow eyebrow--dark">Готовые ориентиры</div><h2>Три уровня автономности</h2></div>
            <p>Это стартовые комплектации для понимания бюджета. После расчёта вы получите варианты «необходимое», «оптимальное» и «с запасом».</p>
          </div>
          <div className="package-grid">
            {packages.map((item) => <article className={`package-card ${item.featured ? "package-card--featured" : ""}`} key={item.name}>
              {item.featured && <span className="package-card__badge">Оптимальный</span>}
              <div className="package-card__media">
                <Image src={item.image} alt={item.alt} fill sizes="(max-width: 820px) 100vw, 33vw" />
              </div>
              <h3>{item.name}</h3><p className="package-card__for">{item.for}</p>
              <div className="package-card__power"><strong>{item.power}</strong><span>{item.battery}</span></div>
              <ul>{item.includes.map((row) => <li key={row}>{row}</li>)}</ul>
              <div className="package-card__price">{item.price} <small>ориентир</small></div>
              <a className={`button ${item.featured ? "" : "button--dark"}`} href={whatsappLink(`Здравствуйте! Хочу расчёт комплектации «${item.name}» (${item.power}, ${item.battery}).`)} target="_blank" rel="noreferrer">Рассчитать под мой дом</a>
            </article>)}
          </div>
        </div>
      </section>

      <section className="section section--soft" id="articles">
        <div className="container">
          <div className="section-head">
            <div><div className="eyebrow eyebrow--dark">База знаний</div><h2>Понятно о солнечной энергии</h2></div>
            <p>Расчёты и сравнения без рекламных сокращений: мощность панелей, полезная ёмкость батареи, резерв и реальная комплектация.</p>
          </div>
          <div className="knowledge-grid">
            {articles.map((article) => (
              <article className="knowledge-card" key={article.slug}>
                <a className="knowledge-card__media" href={`/${article.slug}/`} aria-label={`Читать: ${article.h1}`}>
                  <Image src={article.image} alt={article.alt} fill sizes="(max-width: 820px) 100vw, 33vw" />
                </a>
                <div className="knowledge-card__content">
                  <span>Практический гид</span>
                  <h3><a href={`/${article.slug}/`}>{article.h1}</a></h3>
                  <p>{article.lead}</p>
                  <a className="text-link" href={`/${article.slug}/`}>Читать статью <ArrowRight size={17}/></a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sand" id="faq">
        <div className="narrow">
          <div className="section-head section-head--single"><div className="eyebrow eyebrow--dark">Коротко о главном</div><h2>Вопросы об автономной станции</h2></div>
          <div className="faq-list">{faqs.map((item) => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</div>
        </div>
      </section>

      <div className="lead-wrap"><div className="container"><LeadForm /></div></div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}/>
    </>
  );
}
