/* i18n strings + localized data for the Event Wizard (Uzbek / Russian). */

export type Lang = "uz" | "ru";
export type Loc = { uz: string; ru: string };
export const pick = (v: Loc, lang: Lang) => v[lang];

export interface Strings {
  heroTitle: string;
  heroSub: string;
  secLocation: string;
  secAnlass: string;
  secWann: string;
  secSeating: string;
  secGuests: string;
  weitereInfos: string;
  datum: string;
  konkretesDatum: string;
  flexibel: string;
  wunschtermin: string;
  alternativtermin: string;
  optional: string;
  altWaehlen: string;
  flexMonth: string;
  uhrzeit: string;
  soat: string;
  seatingInfo: string;
  ctaDatumRaum: string;
  ctaPakete: string;
  ctaSpeisen: string;
  ctaDekor: string;
  ctaExtras: string;
  ctaUebersicht: string;
  ctaKontakt: string;
  ctaSenden: string;
  ctaGesendet: string;
  ctaNote: string;
  ctaMenuNote: string;
  ctaDateNote: string;
  stepEvent: string;
  stepEventSub: string;
  stepDatumRaum: string;
  stepPakete: string;
  stepKontakt: string;
  preisentwicklung: string;
  guenstigsterMonat: string;
  waehlenTermin: string;
  monthLabel: string;
  weitereRaeume: string;
  anpassen: string;
  weitereTermine: string;
  weitereTermineSub: string;
  datumWaehlen: string;
  sonderangebot: string;
  bestpreis: string;
  sehrGefragt: string;
  preiseInkl: string;
  pers: string;
  perPerson: string;
  gesamt: string;
  gaesteWord: string;
  from(p: string): string;
  verfRaeumeAm(n: number): string;
  selDay(n: number): string;
  fuerPersonen(n: number): string;
  gesamtkostenLine(guests: number, pp: string): string;
  subUebersichtTitle: string;
  subUebersichtSub: string;
  gesamtkosten: string;
  ovAnlass: string;
  ovLocation: string;
  ovRaum: string;
  ovDatumZeit: string;
  ovGaeste: string;
  ovBestuhlung: string;
  ovMenu: string;
  ovPakete: string;
  ovProPerson: string;
  dauerGetraenke: string;
  dauerGetraenkeSub: string;
  addBtn: string;
  addedBtn: string;
  danke: string;
  firstNameDefault: string;
  confirmPre: string;
  confirmPost: string;
  phoneDefault: string;
  anfrageNr: string;
  weitereAnfrage: string;
  formTitle: string;
  formSub: string;
  kontaktiertWie: string;
  kontaktdaten: string;
  visitDateLabel: string;
  visitDateHint: string;
  visitDatePlaceholder: string;
  vorname: string;
  vornamePh: string;
  nachname: string;
  nachnamePh: string;
  telefon: string;
  telefonPh: string;
  telefonHint: string;
  nachricht: string;
  nachrichtPh: string;
  consent: string;
  ihrEvent: string;
  aendern: string;
  paketeExtras: string;
  keineExtras: string;
  geschaetzteKosten: string;
  taxNote: string;
  ming: string;
  endpreis: string;
  dateLabel: string;
  weekdays: string[];
  chartMonths: string[];
}

const UZ: Strings = {
  heroTitle: "Tadbiringiz uchun shaxsiy taklifni atigi 4 daqiqada oling",
  heroSub: "Bepul, hech qanday majburiyatsiz va aynan siz uchun.",
  secLocation: "Qaysi joyni tanlaysiz?",
  secAnlass: "Tadbir turini tanlang",
  secWann: "Tadbiringiz qachon bo'ladi?",
  secSeating: "Qanday o'rindiq joylashuvini afzal ko'rasiz?",
  secGuests: "Nechta mehmon kutyapsiz?",
  weitereInfos: "Batafsil",
  datum: "SANA",
  konkretesDatum: "Aniq sana",
  flexibel: "Hali aniq emas",
  wunschtermin: "Istalgan sana",
  flexMonth: "Qaysi oyni mo'ljallayapsiz?",
  alternativtermin: "Muqobil sana",
  optional: "(ixtiyoriy)",
  altWaehlen: "Muqobil sanani tanlash",
  uhrzeit: "VAQT",
  soat: "soat",
  seatingInfo: "Yig'ilish va konferensiyalar uchun barcha o'rindiq joylashuvlari mavjud – qatorli joylashuvdan parlament uslubigacha.",
  ctaDatumRaum: "DAVOM ETISH → SANA",
  ctaPakete: "DAVOM ETISH → PAKETLARNI SOZLASH",
  ctaSpeisen: "DAVOM ETISH → TAOMLAR",
  ctaDekor: "DAVOM ETISH → BEZAKLAR",
  ctaExtras: "DAVOM ETISH → QO'SHIMCHALAR",
  ctaUebersicht: "DAVOM ETISH → UMUMIY KO'RINISH",
  ctaKontakt: "DAVOM ETISH → ALOQA",
  ctaSenden: "SO'ROVNI YUBORISH",
  ctaGesendet: "SO'ROV YUBORILDI ✓",
  ctaNote: "Davom etish uchun ism va telefon raqamini kiriting.",
  ctaMenuNote: "Davom etish uchun kamida bitta menyu tanlang.",
  ctaDateNote: "Davom etish uchun sana yoki oyni tanlang.",
  stepEvent: "Tadbiringiz",
  stepEventSub: "~4 daqiqa",
  stepDatumRaum: "Sana",
  stepPakete: "Paketlar",
  stepKontakt: "Aloqa",
  preisentwicklung: "Narx dinamikasi",
  guenstigsterMonat: "Eng arzon oy",
  waehlenTermin: "Quyidagi taqvimdan aniq sanani tanlang:",
  monthLabel: "Iyul 2026",
  weitereRaeume: "Boshqa mavjud xonalar",
  anpassen: "Sozlash va tanlash",
  weitereTermine: "Boshqa mavjud sanalar",
  weitereTermineSub: "Tadbiringiz uchun xonalari mavjud bo'lgan boshqa sanalar.",
  datumWaehlen: "Sanani tanlash",
  sonderangebot: "Maxsus taklif",
  bestpreis: "Eng yaxshi narx",
  sehrGefragt: "Juda talab katta",
  preiseInkl: "Narxlar 1 kishiga, ichimliklar va bufet bilan",
  pers: "kishi",
  perPerson: "1 kishiga",
  gesamt: "Jami",
  gaesteWord: "mehmon",
  from: (p) => `${p} dan`,
  verfRaeumeAm: (n) => `${n}-iyul uchun mavjud xonalar`,
  selDay: (n) => `${n}-iyul`,
  fuerPersonen: (n) => `${n} kishi uchun · moslashtirilishi mumkin`,
  gesamtkostenLine: (guests, pp) => `${guests} kishi · ${pp} 1 kishiga`,
  subUebersichtTitle: "Konfiguratsiyangiz umumiy ko'rinishda",
  subUebersichtSub: "Tanlovingizni tekshiring. Hammasini keyinroq shaxsiy suhbatda o'zgartirish mumkin.",
  gesamtkosten: "TAXMINIY UMUMIY NARX",
  ovAnlass: "Tadbir",
  ovLocation: "Joy",
  ovRaum: "Xona",
  ovDatumZeit: "Sana va vaqt",
  ovGaeste: "Mehmonlar",
  ovBestuhlung: "O'rindiq joylashuvi",
  ovMenu: "Menyu",
  ovPakete: "TANLANGAN PAKETLAR VA QO'SHIMCHALAR",
  ovProPerson: "1 kishiga (taxminiy)",
  dauerGetraenke: "Ichimlik paketi davomiyligi",
  dauerGetraenkeSub: "Bir kishi uchun asosiy narxni belgilaydi.",
  addBtn: "+ Qo'shish",
  addedBtn: "✓ Qo'shildi",
  danke: "Rahmat",
  firstNameDefault: "so'rovingiz uchun",
  confirmPre: "Majburiyatsiz so'rovingiz bizga yetib keldi. Tadbir bo'yicha maslahatchi 24 soat ichida ",
  confirmPost: " raqami orqali siz bilan bog'lanadi.",
  phoneDefault: "raqamingiz",
  anfrageNr: "SO'ROV RAQAMINGIZ",
  weitereAnfrage: "Yangi so'rov boshlash",
  formTitle: "Deyarli tayyor – siz bilan qanday bog'lanaylik?",
  formSub: "Biz sizning shaxsiy taklifingizni tayyorlaymiz va telefon orqali bog'lanamiz.",
  kontaktiertWie: "SIZ BILAN QANDAY BOG'LANAYLIK?",
  kontaktdaten: "ALOQA MA'LUMOTLARINGIZ",
  visitDateLabel: "Tashrif sanasi",
  visitDateHint: "Joyni ko'rish uchun qulay kuningizni tanlang.",
  visitDatePlaceholder: "Sanani tanlang",
  vorname: "Ism",
  vornamePh: "Ism",
  nachname: "Familiya",
  nachnamePh: "mas., Karimova",
  telefon: "Telefon raqami",
  telefonPh: "90 123 45 67",
  telefonHint: "Biz sizga qo'ng'iroq qilamiz – ma'lumotlaringiz uchinchi shaxslarga berilmaydi.",
  nachricht: "Xabar",
  nachrichtPh: "Xabaringizni yozing…",
  consent: "Yuborish orqali siz taklif tayyorlash uchun telefon orqali bog'lanishimizga rozilik bildirasiz.",
  ihrEvent: "TADBIRINGIZ",
  aendern: "O'zgartirish",
  paketeExtras: "Paketlar va qo'shimchalar",
  keineExtras: "Hali qo'shimcha tanlanmagan.",
  geschaetzteKosten: "TAXMINIY NARX",
  taxNote: "QQS, xona ijarasi va texnika narxga kiritilgan",
  ming: "ming",
  endpreis: "Yakuniy narx shaxsiy taklifda belgilanadi.",
  dateLabel: "Du., 2026-yil 6-iyul",
  weekdays: ["DU", "SE", "CH", "PA", "JU", "SH", "YA"],
  chartMonths: ["Yan", "Fev", "Mar", "Apr", "May", "Iyn", "Iyl", "Avg", "Sen", "Okt", "Noy", "Dek"],
};

const RU: Strings = {
  heroTitle: "Получите персональное предложение для вашего события всего за 4 минуты",
  heroSub: "Бесплатно, без обязательств и специально для вас.",
  secLocation: "Какую площадку выбрать?",
  secAnlass: "Выберите тип мероприятия",
  secWann: "Когда состоится ваше событие?",
  secSeating: "Какую рассадку вы предпочитаете?",
  secGuests: "Сколько гостей вы ожидаете?",
  weitereInfos: "Подробнее",
  datum: "ДАТА",
  konkretesDatum: "Конкретная дата",
  flexibel: "Пока не решил",
  wunschtermin: "Желаемая дата",
  flexMonth: "Какой месяц планируете?",
  alternativtermin: "Альтернативная дата",
  optional: "(необязательно)",
  altWaehlen: "Выбрать альтернативную дату",
  uhrzeit: "ВРЕМЯ",
  soat: "ч.",
  seatingInfo: "Для совещаний и конференций доступны все формы рассадки — от рядной до парламентской.",
  ctaDatumRaum: "ДАЛЕЕ → ДАТА",
  ctaPakete: "ДАЛЕЕ → НАСТРОЙКА ПАКЕТОВ",
  ctaSpeisen: "ДАЛЕЕ → БЛЮДА",
  ctaDekor: "ДАЛЕЕ → ДЕКОР",
  ctaExtras: "ДАЛЕЕ → ДОПОЛНЕНИЯ",
  ctaUebersicht: "ДАЛЕЕ → ОБЗОР",
  ctaKontakt: "ДАЛЕЕ → КОНТАКТЫ",
  ctaSenden: "ОТПРАВИТЬ ЗАЯВКУ",
  ctaGesendet: "ЗАЯВКА ОТПРАВЛЕНА ✓",
  ctaNote: "Укажите имя и номер телефона, чтобы продолжить.",
  ctaMenuNote: "Выберите хотя бы одно меню, чтобы продолжить.",
  ctaDateNote: "Выберите дату или месяц, чтобы продолжить.",
  stepEvent: "Ваше событие",
  stepEventSub: "~4 мин.",
  stepDatumRaum: "Дата",
  stepPakete: "Пакеты",
  stepKontakt: "Контакты",
  preisentwicklung: "Динамика цен",
  guenstigsterMonat: "Самый выгодный месяц",
  waehlenTermin: "Выберите конкретную дату в календаре ниже:",
  monthLabel: "Июль 2026",
  weitereRaeume: "Другие доступные залы",
  anpassen: "Настроить и выбрать",
  weitereTermine: "Другие доступные даты",
  weitereTermineSub: "Другие даты со свободными залами для вашего мероприятия.",
  datumWaehlen: "Выбрать дату",
  sonderangebot: "Спецпредложение",
  bestpreis: "Лучшая цена",
  sehrGefragt: "Высокий спрос",
  preiseInkl: "Цены за чел., включая напитки и буфет",
  pers: "чел.",
  perPerson: "за чел.",
  gesamt: "Итого",
  gaesteWord: "гостей",
  from: (p) => `от ${p}`,
  verfRaeumeAm: (n) => `Доступные залы на ${n} июля`,
  selDay: (n) => `${n} июля`,
  fuerPersonen: (n) => `На ${n} чел. · настраивается индивидуально`,
  gesamtkostenLine: (guests, pp) => `${guests} чел. · ${pp} за чел.`,
  subUebersichtTitle: "Обзор вашей конфигурации",
  subUebersichtSub: "Проверьте свой выбор. Всё можно скорректировать позже при личной беседе.",
  gesamtkosten: "ОЦЕНОЧНАЯ ОБЩАЯ СТОИМОСТЬ",
  ovAnlass: "Мероприятие",
  ovLocation: "Площадка",
  ovRaum: "Зал",
  ovDatumZeit: "Дата и время",
  ovGaeste: "Гости",
  ovBestuhlung: "Рассадка",
  ovMenu: "Меню",
  ovPakete: "ВЫБРАННЫЕ ПАКЕТЫ И ДОПОЛНЕНИЯ",
  ovProPerson: "За человека (оценочно)",
  dauerGetraenke: "Длительность пакета напитков",
  dauerGetraenkeSub: "Определяет базовую цену на человека.",
  addBtn: "+ Добавить",
  addedBtn: "✓ Добавлено",
  danke: "Спасибо",
  firstNameDefault: "за вашу заявку",
  confirmPre: "Ваша необязывающая заявка получена. Менеджер по мероприятиям свяжется с вами по телефону ",
  confirmPost: " в течение 24 часов.",
  phoneDefault: "вашему номеру",
  anfrageNr: "НОМЕР ВАШЕЙ ЗАЯВКИ",
  weitereAnfrage: "Начать новую заявку",
  formTitle: "Почти готово — как с вами связаться?",
  formSub: "Мы подготовим персональное предложение и свяжемся по телефону.",
  kontaktiertWie: "КАК С ВАМИ СВЯЗАТЬСЯ?",
  kontaktdaten: "ВАШИ КОНТАКТНЫЕ ДАННЫЕ",
  visitDateLabel: "Дата визита",
  visitDateHint: "Выберите удобный день для просмотра площадки.",
  visitDatePlaceholder: "Выберите дату",
  vorname: "Имя",
  vornamePh: "Имя",
  nachname: "Фамилия",
  nachnamePh: "напр., Каримова",
  telefon: "Номер телефона",
  telefonPh: "90 123 45 67",
  telefonHint: "Мы вам позвоним — данные не передаются третьим лицам.",
  nachricht: "Сообщение",
  nachrichtPh: "Напишите ваше сообщение…",
  consent: "Отправляя заявку, вы соглашаетесь, что мы свяжемся с вами по телефону для подготовки предложения.",
  ihrEvent: "ВАШЕ СОБЫТИЕ",
  aendern: "Изменить",
  paketeExtras: "Пакеты и дополнения",
  keineExtras: "Дополнения ещё не выбраны.",
  geschaetzteKosten: "ОЦЕНОЧНАЯ СТОИМОСТЬ",
  taxNote: "Вкл. НДС, аренду зала и технику",
  ming: "тыс.",
  endpreis: "Окончательная цена определяется в персональном предложении.",
  dateLabel: "Пн., 6 июля 2026",
  weekdays: ["ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ", "ВС"],
  chartMonths: ["Янв", "Фев", "Мар", "Апр", "Май", "Июн", "Июл", "Авг", "Сен", "Окт", "Ноя", "Дек"],
};

export const STR: Record<Lang, Strings> = { uz: UZ, ru: RU };
