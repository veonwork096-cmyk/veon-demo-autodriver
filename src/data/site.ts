// Facts for the homepage. Source: veon/client.json (company.contacts, socials, C-002, C-003, C-004, C-012, C-014)
// and content/client-assets/home.html (the client's own texts). Nothing here is invented.

export interface Phone { tel: string; display: string; }

export const phones = {
  main: { tel: "+380754372021", display: "(075) 437-20-21" },
  mainAlt: { tel: "+380974372021", display: "(097) 437-20-21" },
  branch: { tel: "+380754164847", display: "(075) 416-48-47" },
  branchAlt: { tel: "+380974164847", display: "(097) 416-48-47" },
} satisfies Record<string, Phone>;

export const address = {
  street: "просп. Червоної Калини, 77",
  full: "м. Львів, просп. Червоної Калини, 77, кв.143",
  district: "Сихівський район",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=%D0%9B%D1%8C%D0%B2%D1%96%D0%B2%2C%20%D0%BF%D1%80%D0%BE%D1%81%D0%BF.%20%D0%A7%D0%B5%D1%80%D0%B2%D0%BE%D0%BD%D0%BE%D1%97%20%D0%9A%D0%B0%D0%BB%D0%B8%D0%BD%D0%B8%2C%2077",
};

export const socials = [
  { name: "Instagram", url: "https://www.instagram.com/edriver_avtoshkola" },
  { name: "Facebook", url: "https://www.facebook.com/e.driver.ua" },
  { name: "TikTok", url: "https://www.tiktok.com/@edriver_avtoshkola" },
];

export const nav = [
  { href: "#route", label: "Як отримати права" },
  { href: "#courses", label: "Навчання і ціни" },
  { href: "#school", label: "Школа" },
  { href: "#contacts", label: "Контакти" },
];

export const FUTURE_NOTE = "Розділ у розробці";
export const FORM_NOTE = "Онлайн-заявка зʼявиться в повній версії сайту";

export const steps = [
  { title: "Запис до автошколи", text: "Подання необхідних документів та офіційне оформлення у зручну навчальну групу." },
  { title: "Теоретичний курс", text: "Очні заняття вранці, ввечері або дистанційне онлайн-навчання з викладачем." },
  { title: "Теоретичний іспит", text: "Складання тесту за правилами дорожнього руху в сервісному центрі МВС." },
  { title: "Практичний курс водіння", text: "Опановуємо маневрування на майданчику та впевнений рух у реальному міському потоці." },
  { title: "Практичний іспит у ТСЦ", text: "Успішне складання водіння на екзаменаційному маршруті сервісного центру." },
  { title: "Отримання посвідчення водія", text: "Вітаємо! Ви стали повноправним водієм. Тепер ваша черга впевнено керувати." },
];

export const documents = [
  "Паспорт (або ID-картка з витягом)",
  "Ідентифікаційний код (ІПН)",
  "2 фотокартки (розмір 3×4 см)",
  "Медична довідка (форма 083/о)",
];
