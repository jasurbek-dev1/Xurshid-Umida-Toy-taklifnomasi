export type Lang = "uz" | "ru";

const uz = {
  openHint: "Ochish uchun bosing yoki yuqoriga suring",
  heroCaption: "BAXTIMIZ GUVOHI BO'LING",
  scrollHint: "PASTGA SURING",
  letterHeading: "Qadrli va muhtaram mehmonimiz!",
  letterP1:
    "Hayotimizning eng unutilmas va quvonchli kunlaridan biri — nikoh oqshomimizni siz azizlar davrasida o'tkazishni niyat qildik.",
  letterHighlight: "Sizni ushbu baxtli kechamizda ko'rishdan mamnun bo'lamiz.",
  bandInvite:
    "Nikoh kechamizning fayzli va unutilmas o'tishida aziz mehmonimiz bo'lishingizni chin dildan kutib qolamiz.",
  month: "Dekabr",
  weekdays: ["Dsh", "Ssh", "Chsh", "Psh", "Jum", "Shn", "Yak"],
  dateBadge: "15 Dekabr,2026",
  venueHeading: "To'yxona Manzili",
  venueAddress: "Buxoro viloyati, Romitan tumani, Versal to'yxonasi",
  venueButton: "Xaritadan ko'rish",
  bandDream: "Baxtli kunimizga oz qoldi...",
  bandThanks:
    "Baxtli kunimizda biz bilan birga bo'lib, quvonchimizga sherik bo'lganingiz uchun chin dildan minnatdormiz!",
  footerCaption: "TASHRIFINGIZDAN MAMNUNMIZ",
};

export type Strings = typeof uz;

const ru: Strings = {
  openHint: "Нажмите или проведите вверх, чтобы открыть",
  heroCaption: "БУДЬТЕ СВИДЕТЕЛЯМИ НАШЕГО СЧАСТЬЯ",
  scrollHint: "ЛИСТАЙТЕ ВНИЗ",
  letterHeading: "Дорогие и уважаемые гости!",
  letterP1:
    "Один из самых незабываемых и радостных дней нашей жизни — нашу свадьбу — мы хотим разделить в кругу самых близких и дорогих людей.",
  letterHighlight: "Будем рады видеть вас на нашем счастливом торжестве.",
  bandInvite:
    "От всего сердца ждём вас, чтобы сделать этот день по-настоящему тёплым и незабываемым.",
  month: "Декабрь",
  weekdays: ["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"],
  dateBadge: "15 Декабря,2026",
  venueHeading: "Место проведения",
  venueAddress: "Бухарская область, Ромитанский район, банкетный зал «Версаль»",
  venueButton: "Открыть на карте",
  bandDream: "До нашего счастливого дня...",
  bandThanks:
    "От всей души благодарим за то, что разделили с нами радость этого счастливого дня!",
  footerCaption: "БУДЕМ РАДЫ ВАШЕМУ ПРИСУТСТВИЮ",
};

export const strings: Record<Lang, Strings> = { uz, ru };
