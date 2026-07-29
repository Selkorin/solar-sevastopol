export const site = {
  name: "Свой Свет",
  url: "https://svoy-svet-krym.werni.chatgpt.site",
  descriptor: "Солнечные электростанции под ключ в Крыму",
  phoneDisplay: "+7 978 947-45-93",
  phone: "+79789474593",
  whatsapp: "79789474593",
  city: "Севастополь",
  hours: "Ежедневно, 09:00–20:00",
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const nav = [
  { href: "/#solutions", label: "Решения" },
  { href: "/#calculator", label: "Калькулятор" },
  { href: "/#process", label: "Как работаем" },
  { href: "/#articles", label: "Статьи" },
  { href: "/#faq", label: "Вопросы" },
  { href: "/kontakty/", label: "Контакты" },
];
