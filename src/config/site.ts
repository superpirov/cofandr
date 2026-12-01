export type Founder = {
  name: string;
  role: string;
  /** Положите PNG в /public/images/founders/ — при отсутствии файла показывается монограмма. */
  photo: string;
  monogram: string;
};

export const site = {
  name: "Кофандр",
  tagline: "Комплексные решения для кофейного бизнеса",
  courseName: "КофеСтарт",
  foundersLine: "Руслан Даудов и Валентин Сенькин",
  founders: [
    {
      name: "Руслан Даудов",
      role: "Сооснователь «Кофандр»",
      photo: "/images/founders/ruslan-daudov.png",
      monogram: "РД",
    },
    {
      name: "Валентин Сенькин",
      role: "Сооснователь «Кофандр»",
      photo: "/images/founders/valentin-senkin.png",
      monogram: "ВС",
    },
  ] satisfies Founder[],
  /** TODO: заменить на реальные контакты поддержки. */
  email: "hello@example.com",
  telegram: "https://t.me/username",
  telegramLabel: "@username",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, ""),
  description:
    "Практическая программа по запуску кофейни от владельцев 8+ действующих точек: концепция, локация, документы, оборудование, барная карта и финансовая модель.",
  nav: [
    { href: "/#about", label: "Основатели" },
    { href: "/#program", label: "Программа" },
    { href: "/#results", label: "Опыт" },
    { href: "/#pricing", label: "Тарифы" },
    { href: "/#faq", label: "FAQ" },
  ],
  legal: [
    { href: "/legal/privacy", label: "Политика конфиденциальности" },
    { href: "/legal/offer", label: "Публичная оферта" },
    { href: "/legal/personal-data", label: "Обработка персональных данных" },
  ],
  /** Реквизиты продавца (данные из справки банка). */
  seller: {
    name: "Индивидуальный предприниматель Сенькин Валентин Валерьевич",
    inn: "720205332457",
    ogrnip: "319723200084265",
    email: "hello@example.com",
    bank: {
      account: "40802810920001266628",
      name: "ООО «Банк Точка»",
      bik: "044525104",
      inn: "9721194461",
      corrAccount: "30101810745374525104",
      address:
        "109044, г. Москва, вн.тер.г. муниципальный округ Южнопортовый, пер. 3-й Крутицкий, д. 11, помещ. 7Н",
    },
  },
} as const;
