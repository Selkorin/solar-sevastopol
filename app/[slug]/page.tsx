import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, MapPin } from "lucide-react";
import { LeadForm } from "@/components/LeadForm";
import { articles } from "@/lib/articles";
import { cities, services } from "@/lib/content";
import { site, whatsappLink } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

const cityLabels: Record<string, string> = {
  sevastopol: "Севастополь",
  simferopol: "Симферополь",
  yalta: "Ялта",
  alushta: "Алушта",
  evpatoriya: "Евпатория",
  feodosiya: "Феодосия",
  kerch: "Керчь",
  bahchisaray: "Бахчисарай",
};

const breadcrumbNode = (section: string, name: string, path: string) => ({
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Главная", item: site.url },
    { "@type": "ListItem", position: 2, name: section, item: `${site.url}/#${section === "Статьи" ? "articles" : section === "География" ? "geo" : "solutions"}` },
    { "@type": "ListItem", position: 3, name, item: `${site.url}${path}` },
  ],
});

const schemaGraph = (...nodes: Record<string, unknown>[]) => ({
  "@context": "https://schema.org",
  "@graph": nodes,
});

export function generateStaticParams() {
  return [...services, ...cities, ...articles].map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (service) return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/${slug}/` },
    openGraph: { title: service.title, description: service.description, url: `/${slug}/`, images: [{ url: service.image, alt: service.alt }] },
  };
  const city = cities.find((item) => item.slug === slug);
  if (city) return {
    title: city.title,
    description: city.description,
    alternates: { canonical: `/${slug}/` },
    openGraph: { title: city.title, description: city.description, url: `/${slug}/`, images: [{ url: "/images/solnechnye-paneli-krym-dom-u-morya.webp", alt: `Солнечные панели для дома в ${city.name}` }] },
  };
  const article = articles.find((item) => item.slug === slug);
  if (article) return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `/${slug}/` },
    openGraph: { type: "article", title: article.title, description: article.description, url: `/${slug}/`, modifiedTime: article.dateModified, images: [{ url: article.image, alt: article.alt }] },
  };
  return {};
}

function ServicePage({ slug }: { slug: string }) {
  const data = services.find((item) => item.slug === slug)!;
  const relatedArticles = articles.slice(0, 3);
  const schema = schemaGraph(
    {
      "@type": "Service",
      "@id": `${site.url}/${data.slug}/#service`,
      name: data.h1,
      description: data.description,
      url: `${site.url}/${data.slug}/`,
      image: `${site.url}${data.image}`,
      provider: { "@id": `${site.url}/#business` },
      areaServed: { "@type": "AdministrativeArea", name: "Крым" },
      serviceType: data.h1,
    },
    {
      "@type": "FAQPage",
      mainEntity: [{ "@type": "Question", name: data.question, acceptedAnswer: { "@type": "Answer", text: data.answer } }],
    },
    breadcrumbNode("Услуги", data.h1, `/${data.slug}/`),
  );

  return <>
    <section className="page-hero">
      <div className="page-hero__media"><Image src={data.image} alt={data.alt} fill priority sizes="100vw" /></div>
      <div className="container page-hero__inner"><div className="breadcrumbs"><a href="/">Главная</a><span>/</span><span>Услуги</span></div><div className="eyebrow">{data.eyebrow}</div><h1>{data.h1}</h1><p>{data.lead}</p><a className="button" href={whatsappLink(`Здравствуйте! Нужен расчёт: ${data.h1}.`)} target="_blank" rel="noreferrer">Получить расчёт <ArrowRight size={18}/></a></div>
    </section>
    <section className="content"><div className="container article-grid"><article>
      <div className="answer-box"><strong>{data.directAnswer}</strong></div>
      <h2>Что входит в решение под ключ</h2><ul className="check-list">{data.benefits.map((item) => <li key={item}><CheckCircle2 size={19}/>{item}</li>)}</ul>
      <h2 style={{marginTop: "62px"}}>{data.question}</h2><p>{data.answer}</p>
      <table className="spec-table"><thead><tr><th>Параметр</th><th>Как решаем</th></tr></thead><tbody>{data.table.map((row) => <tr key={row.label}><td>{row.label}</td><td>{row.value}</td></tr>)}</tbody></table>
      <h2 style={{marginTop: "62px"}}>Как рассчитываем станцию для объекта</h2>
      <p>Начинаем не с модели оборудования, а с задачи: анализируем дневное и ночное потребление, максимальную одновременную мощность, пусковые токи и желаемое время резерва. Затем проверяем площадь, ориентацию и затенение крыши, состояние щита и длину трасс.</p>
      <p>В предложении отдельно показываем мощность массива панелей, номинал инвертора и полезную ёмкость аккумулятора. Это позволяет сравнить комплектации по одинаковым параметрам и не платить за оборудование, которое не решает вашу задачу.</p>
      <h2 style={{marginTop: "62px"}}>Что прислать для предварительной сметы</h2>
      <p>Достаточно среднего счёта за электричество, адреса, нескольких фотографий крыши и щита, а также списка приборов, которые должны работать при отключении. После проверки объекта состав станции, цена и сроки фиксируются в договоре.</p>
      <nav className="article-related" aria-label="Материалы по теме"><strong>Полезно прочитать</strong>{relatedArticles.map((item) => <a href={`/${item.slug}/`} key={item.slug}>{item.h1}<ArrowRight size={15}/></a>)}</nav>
    </article><aside className="side-cta"><strong>Смета в день обращения</strong><p>Ответьте на несколько вопросов — получите 2–3 комплектации без навязывания лишнего оборудования.</p><a className="button" href={whatsappLink(`Здравствуйте! Нужна смета: ${data.h1}.`)} target="_blank" rel="noreferrer">Написать в WhatsApp</a></aside></div></section>
    <div className="lead-wrap" style={{paddingTop: "80px"}}><div className="container"><LeadForm title={`Рассчитать ${data.h1.toLowerCase()}`}/></div></div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}}/>
  </>;
}

function CityPage({ slug }: { slug: string }) {
  const data = cities.find((item) => item.slug === slug)!;
  const cityLabel = cityLabels[slug];
  const cityFaqs = [
    { q: `Сколько стоит солнечная станция в ${data.name}?`, a: "Ориентир начинается от 390 000 ₽ за резервную систему 3 кВт и от 690 000 ₽ за гибридную станцию 5 кВт с аккумулятором 10 кВт·ч. Точную цену определяем после проверки нагрузки, крыши и щита." },
    { q: `Выезжаете ли вы на объект в ${data.name}?`, a: `Да. Предварительный расчёт готовим по фотографиям и данным об объекте, затем согласовываем выезд в ${data.name} и проверку места монтажа.` },
  ];
  const schema = schemaGraph(
    {
      "@type": "Service",
      "@id": `${site.url}/${slug}/#service`,
      name: `Установка солнечных панелей в ${data.name}`,
      description: data.description,
      url: `${site.url}/${slug}/`,
      image: `${site.url}/images/solnechnye-paneli-krym-dom-u-morya.webp`,
      provider: { "@id": `${site.url}/#business` },
      areaServed: { "@type": "City", name: cityLabel },
      serviceType: "Монтаж солнечных электростанций под ключ",
    },
    {
      "@type": "FAQPage",
      mainEntity: cityFaqs.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
    },
    breadcrumbNode("География", `Солнечные панели в ${data.name}`, `/${slug}/`),
  );

  return <>
    <section className="page-hero">
      <div className="page-hero__media"><Image src="/images/solnechnye-paneli-krym-dom-u-morya.webp" alt={`Солнечные панели для дома в ${data.name}`} fill priority sizes="100vw" /></div>
      <div className="container page-hero__inner"><div className="breadcrumbs"><a href="/">Главная</a><span>/</span><span>География</span></div><div className="eyebrow"><MapPin size={15}/> Выезд и монтаж</div><h1>Солнечные панели в {data.name}</h1><p>{data.lead}</p><a className="button" href={whatsappLink(`Здравствуйте! Нужен расчёт солнечной станции в ${data.name}.`)} target="_blank" rel="noreferrer">Рассчитать объект <ArrowRight size={18}/></a></div>
    </section>
    <section className="content"><div className="container article-grid"><article>
      <div className="answer-box"><strong>«Свой Свет» проектирует, комплектует и устанавливает солнечные станции в {data.name}. Предварительная смета — в день обращения, типовой монтаж — 1–3 дня после доставки оборудования и подготовки объекта.</strong></div>
      <h2>Что учитываем при расчёте в {data.name}</h2><p>{data.specifics}</p><p>{data.roofs}</p>
      <h2 style={{marginTop: "55px"}}>Какая станция подойдёт?</h2><p>{data.recommendation}</p>
      <table className="spec-table"><thead><tr><th>Задача</th><th>Решение</th></tr></thead><tbody><tr><td>Свет при отключениях</td><td>Гибридная станция с LiFePO₄-аккумулятором</td></tr><tr><td>Снижение дневного счёта</td><td>Сетевая солнечная станция</td></tr><tr><td>Длительный мощный резерв</td><td>Гибридная станция + генератор</td></tr></tbody></table>
      <h2 style={{marginTop: "55px"}}>Как проходит подготовка проекта</h2><p>По фотографиям и счёту определяем предварительный диапазон мощности. На объекте проверяем тени, кровлю, ветровую нагрузку, вводной щит, заземление и место для инвертора с аккумуляторами. После этого выдаём сравнимые варианты: необходимый минимум, оптимальную систему и конфигурацию с запасом.</p>
      <h2 style={{marginTop: "55px"}}>Что прислать для первого расчёта</h2><p>Достаточно адреса, фото крыши или участка, среднего счёта и списка критичных приборов. Для автономной системы дополнительно укажите, сколько часов дом должен работать без внешней сети.</p>
      <div className="faq-list article-faq">{cityFaqs.map((item) => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</div>
      <p>Посмотрите также <a href="/gibridnye-stancii-s-akkumulyatorami/">гибридные станции с аккумуляторами</a>, <a href="/solnechnaya-stanciya-5-kvt-dlya-doma-krym/">расчёт станции 5 кВт</a> и <a href="/avtonomnaya-solnechnaya-stanciya-dlya-doma-krym/">гид по автономному электроснабжению</a>.</p>
    </article><aside className="side-cta"><strong>Выезд в {data.name}</strong><p>Подготовим предварительную конфигурацию по фото и данным об объекте.</p><a className="button" href={whatsappLink(`Здравствуйте! Нужен расчёт станции в ${data.name}.`)} target="_blank" rel="noreferrer">Отправить данные</a></aside></div></section>
    <div className="lead-wrap" style={{paddingTop: "80px"}}><div className="container"><LeadForm title={`Получить расчёт для объекта в ${data.name}`}/></div></div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}}/>
  </>;
}

function ArticlePage({ slug }: { slug: string }) {
  const data = articles.find((item) => item.slug === slug)!;
  const schema = schemaGraph(
    {
      "@type": "Article",
      "@id": `${site.url}/${slug}/#article`,
      mainEntityOfPage: `${site.url}/${slug}/`,
      headline: data.h1,
      description: data.description,
      image: { "@type": "ImageObject", url: `${site.url}${data.image}` },
      datePublished: data.dateModified,
      dateModified: data.dateModified,
      author: { "@type": "Organization", name: site.name, url: site.url },
      publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/brand/znak-cvetnoy.svg` } },
      about: ["Солнечные электростанции", "Автономное электроснабжение", "Крым"],
    },
    {
      "@type": "FAQPage",
      mainEntity: data.faqs.map((item) => ({ "@type": "Question", name: item.q, acceptedAnswer: { "@type": "Answer", text: item.a } })),
    },
    breadcrumbNode("Статьи", data.h1, `/${slug}/`),
  );

  return <>
    <section className="page-hero page-hero--article">
      <div className="page-hero__media"><Image src={data.image} alt={data.alt} fill priority sizes="100vw" /></div>
      <div className="container page-hero__inner"><div className="breadcrumbs"><a href="/">Главная</a><span>/</span><a href="/#articles">Статьи</a></div><div className="eyebrow">Практический гид</div><h1>{data.h1}</h1><p>{data.lead}</p><time className="article-date" dateTime={data.dateModified}>Обновлено 15 июля 2026</time></div>
    </section>
    <section className="content"><div className="container article-grid"><article>
      <div className="answer-box"><strong>{data.directAnswer}</strong></div>
      {data.sections.map((section) => <section className="article-section" key={section.heading}>
        <h2>{section.heading}</h2>
        {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {section.bullets && <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
        {section.table && <table className="spec-table"><thead><tr>{section.table.headers.map((header) => <th key={header}>{header}</th>)}</tr></thead><tbody>{section.table.rows.map((row) => <tr key={row.join("-")}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody></table>}
      </section>)}
      <h2>Частые вопросы</h2>
      <div className="faq-list article-faq">{data.faqs.map((item) => <details key={item.q}><summary>{item.q}</summary><p>{item.a}</p></details>)}</div>
      <nav className="article-related" aria-label="Материалы и услуги по теме"><strong>Что посмотреть дальше</strong>{data.related.map((item) => <a href={item.href} key={item.href}>{item.label}<ArrowRight size={15}/></a>)}</nav>
    </article><aside className="side-cta"><strong>Нужен расчёт под ваш дом?</strong><p>Пришлите счёт, фото крыши и список резервных приборов. Подготовим 2–3 понятных варианта.</p><a className="button" href={whatsappLink(`Здравствуйте! Прочитал статью «${data.h1}». Нужен расчёт.`)} target="_blank" rel="noreferrer">Получить расчёт</a></aside></div></section>
    <div className="lead-wrap" style={{paddingTop: "80px"}}><div className="container"><LeadForm title="Рассчитать солнечную станцию для моего дома"/></div></div>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}}/>
  </>;
}

export default async function SlugPage({ params }: Props) {
  const { slug } = await params;
  if (services.some((item) => item.slug === slug)) return <ServicePage slug={slug}/>;
  if (cities.some((item) => item.slug === slug)) return <CityPage slug={slug}/>;
  if (articles.some((item) => item.slug === slug)) return <ArticlePage slug={slug}/>;
  notFound();
}
