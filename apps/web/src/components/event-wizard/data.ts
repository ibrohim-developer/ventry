import type { Loc } from "./strings";

/* Placeholder content for the wizard. Proper nouns (venue/room names,
   districts) stay as single strings; prose carries uz/ru translations. */

export type PkgCat = "getraenke" | "speisen" | "dekor" | "extras";

export interface LocationItem {
  id: string;
  name: string;
  desc: Loc;
  cap: string;
  district: string;
  rating: string;
  base: number;
  img: string;
}
export const LOCATIONS: LocationItem[] = [
  { id: "spreespeicher", name: "Spreespeicher", desc: { uz: "Shpree daryosi bo'yidagi tarixiy tadbir maydoni, Oberbaum ko'prigiga qaragan.", ru: "Историческая событийная площадка прямо на берегу Шпрее с видом на Обербаумбрюкке." }, cap: "10–1000", district: "Berlin-Friedrichshain", rating: "4.9", base: 95, img: "linear-gradient(135deg,#3a2418,#6b4a2e 55%,#caa06a)" },
  { id: "white", name: "WHITE Spreelounge", desc: { uz: "Shpree terrasasiga ega uchta noyob tadbir maydoni.", ru: "Три уникальные площадки с собственной террасой на Шпрее." }, cap: "10–600", district: "Berlin-Oberschöneweide", rating: "4.8", base: 89, img: "linear-gradient(135deg,#dfe6ec,#f3f1ec 60%,#e8c98a)" },
  { id: "rivo", name: "RIVO Spreeterrassen", desc: { uz: "May-Ayim-Ufer tarixiy bandargohidagi eksklyuziv muhit.", ru: "Эксклюзивная атмосфера у исторической пристани Май-Айим-Уфер." }, cap: "30–200", district: "Berlin-Kreuzberg", rating: "4.7", base: 99, img: "linear-gradient(135deg,#26314d,#c0623a 60%,#f2b06a)" },
];

export interface AnlassItem { id: string; label: Loc; icon: string }
export const ANLASS: AnlassItem[] = [
  { id: "abend", label: { uz: "Kechki tadbir", ru: "Вечернее мероприятие" }, icon: "glass" },
  { id: "korporativ", label: { uz: "Korporativ tadbir", ru: "Корпоратив" }, icon: "briefcase" },
  { id: "hochzeit", label: { uz: "To'y", ru: "Свадьба" }, icon: "heart" },
  { id: "geburtstag", label: { uz: "Tug'ilgan kun", ru: "День рождения" }, icon: "cake" },
  { id: "weihnachten", label: { uz: "Yangi yil bazmi", ru: "Новогодний праздник" }, icon: "bell" },
  { id: "osh", label: { uz: "Osh", ru: "Ош" }, icon: "plov" },
  { id: "sonstiges", label: { uz: "Boshqa", ru: "Другое" }, icon: "sparkles" },
];

export interface TimeSlot { id: string; label: Loc; range: string; hrs: number }
export const TIMESLOTS: TimeSlot[] = [
  { id: "ertalab", label: { uz: "Ertalab", ru: "Раннее утро" }, range: "06:00 – 11:00", hrs: 5 },
  { id: "vormittags", label: { uz: "Tushgacha", ru: "Утро" }, range: "11:00 – 13:00", hrs: 2 },
  { id: "abends", label: { uz: "Kechqurun", ru: "Вечер" }, range: "18:00 – 23:00", hrs: 5 },
];

export interface SeatItem { id: string; label: Loc }
export const SEATS: SeatItem[] = [
  { id: "gala", label: { uz: "Gala joylashuvi", ru: "Гала-рассадка" } },
  { id: "misch", label: { uz: "Aralash joylashuv", ru: "Смешанная рассадка" } },
  { id: "parlament", label: { uz: "Parlament uslubi", ru: "Парламентская рассадка" } },
  { id: "reihen", label: { uz: "Qatorli joylashuv", ru: "Рядная рассадка" } },
  { id: "steh", label: { uz: "Tik qabul", ru: "Стоячий приём" } },
  { id: "stuhlkreis", label: { uz: "Doira shaklida", ru: "Стулья по кругу" } },
  { id: "tafel", label: { uz: "Banket stol joylashuvi", ru: "Банкетная рассадка" } },
  { id: "uform", label: { uz: "U shakli", ru: "П-образная" } },
];

export interface RoomItem { id: string; name: string; cap: string; time: string; base: number; feature?: Loc; note?: Loc; img: string }
export const ROOMS: RoomItem[] = [
  { id: "saal", name: "Spreesaal", cap: "50–250", time: "18:00–01:00", base: 89, feature: { uz: "Tantanali marosim va bezak narxga kiritilgan", ru: "Выездная церемония и декор включены" }, img: "linear-gradient(135deg,#3a2418,#7a4e28 55%,#caa06a)" },
  { id: "studio", name: "Studio Loft", cap: "20–120", time: "18:00–01:00", base: 92, img: "linear-gradient(135deg,#2e2218,#6b4a2e 60%,#c89a5a)" },
];
export const MORE_ROOMS: RoomItem[] = [
  { id: "alva", name: "ALVA Lounge", cap: "20–50", time: "18:00–01:00", base: 89, note: { uz: "Bu xona tadbiringizga mos kelardi, agar mehmonlar sonini 50 taga kamaytirsangiz yoki o'rindiq joylashuvini Aralash yoki Qatorli joylashuvga o'zgartirsangiz.", ru: "Этот зал подошёл бы для вашего мероприятия, если уменьшить число гостей до 50 или изменить рассадку на смешанную либо рядную." }, img: "linear-gradient(135deg,#3a2a20,#7a5a3a 60%,#caa872)" },
  { id: "lighthouse", name: "Lighthouse – Panoramalounge", cap: "20–50", time: "18:00–01:00", base: 99, note: { uz: "Bu xona tadbiringizga mos kelardi, agar mehmonlar sonini 50 taga kamaytirsangiz yoki o'rindiq joylashuvini Doira shaklida yoki Aralash joylashuvga o'zgartirsangiz.", ru: "Этот зал подошёл бы для вашего мероприятия, если уменьшить число гостей до 50 или изменить рассадку на стулья по кругу либо смешанную." }, img: "linear-gradient(135deg,#26314d,#3a6a8a 60%,#9ac0d0)" },
];

export interface DateRow { n: string; cap: string; tag?: Loc; priceVal: number }
export interface MoreDate { day: Loc; offer?: boolean; rows: DateRow[] }
const FREE_TRAUUNG: Loc = { uz: "Tantanali marosim va bezak narxga kiritilgan", ru: "Выездная церемония и декор включены" };
const DATE_ROWS: DateRow[] = [
  { n: "Lichtermeer", cap: "30–90", tag: FREE_TRAUUNG, priceVal: 95 },
  { n: "Lighthouse – Großes Theater", cap: "50–250", priceVal: 115 },
];
export const MORE_DATES: MoreDate[] = [
  { day: { uz: "Payshanba, 21-may", ru: "Четверг, 21 мая" }, rows: DATE_ROWS },
  { day: { uz: "Juma, 22-may", ru: "Пятница, 22 мая" }, offer: true, rows: DATE_ROWS },
  { day: { uz: "Shanba, 23-may", ru: "Суббота, 23 мая" }, rows: DATE_ROWS },
];

export interface PkgItem { id: string; title: Loc; desc: Loc; price: number; img: string }
export const PKG_ITEMS: Record<PkgCat, PkgItem[]> = {
  getraenke: [
    { id: "cocktail", title: { uz: "Qo'shimcha: Kokteyl paketi", ru: "Апгрейд: коктейльный пакет" }, desc: { uz: "Premium kokteyllar va signature ichimliklar.", ru: "Премиальные коктейли и фирменные напитки." }, price: 5.36, img: "linear-gradient(135deg,#5a2a3a,#9c5a2a 60%,#e8c06a)" },
  ],
  speisen: [
    { id: "buffet", title: { uz: "Flying Buffet", ru: "Flying Buffet" }, desc: { uz: "Issiq va sovuq taomlar joyingizda taqdim etiladi.", ru: "Горячие и холодные деликатесы подаются к столу." }, price: 180, img: "linear-gradient(135deg,#4a3320,#8a6a3a 55%,#d8b878)" },
    { id: "menu", title: { uz: "3 taomli menyu", ru: "Меню из 3 блюд" }, desc: { uz: "Oshpazdan mavsumiy menyu.", ru: "Сезонное меню от шеф-повара." }, price: 250, img: "linear-gradient(135deg,#2e2a22,#6a5a3a 60%,#c8b888)" },
    { id: "bbq", title: { uz: "BBQ stansiyasi", ru: "BBQ-станция" }, desc: { uz: "Mahalliy taomlar bilan jonli grill.", ru: "Живой гриль с местными деликатесами." }, price: 220, img: "linear-gradient(135deg,#3a1c14,#9c3a1e 55%,#e07a3a)" },
  ],
  dekor: [
    { id: "florarch", title: { uz: "Gulli ark va sahna foni", ru: "Цветочная арка и фон сцены" }, desc: { uz: "Tantanali marosim va surat uchun gulli ark.", ru: "Цветочная арка для церемонии и фотозоны." }, price: 6.5, img: "linear-gradient(135deg,#2a3a28,#5a7a48 60%,#b0d088)" },
    { id: "lights", title: { uz: "Yoritish va girlyandalar", ru: "Освещение и гирлянды" }, desc: { uz: "Iliq yoritish, girlyanda va sham bezaklari.", ru: "Тёплый свет, гирлянды и свечи." }, price: 3.2, img: "linear-gradient(135deg,#2a1640,#6a2a8a 55%,#c05ad0)" },
    { id: "tablesetting", title: { uz: "Stol bezagi va kompozitsiyalar", ru: "Декор столов и композиции" }, desc: { uz: "Stol uchun gul kompozitsiyalari va matolar.", ru: "Цветочные композиции и текстиль для столов." }, price: 4.8, img: "linear-gradient(135deg,#5a2a3a,#9c5a2a 60%,#e8c06a)" },
  ],
  extras: [
    { id: "fotobox", title: { uz: "Fotobox", ru: "Фотобудка" }, desc: { uz: "Tezkor bosma va raqamli galereya.", ru: "Моментальная печать и цифровая галерея." }, price: 2.1, img: "linear-gradient(135deg,#3a2a3a,#7a4a6a 60%,#c89ab0)" },
    { id: "blumen", title: { uz: "Gulli bezak", ru: "Цветочный декор" }, desc: { uz: "Stol uchun gul kompozitsiyalari va kutib olish.", ru: "Цветочные композиции на столы и приём." }, price: 3.4, img: "linear-gradient(135deg,#2a3a28,#5a7a48 60%,#b0d088)" },
    { id: "snack", title: { uz: "Tungi gazak", ru: "Ночной перекус" }, desc: { uz: "Yarim tundan keyin gazaklar va kartoshka fri.", ru: "Карривурст и картофель фри после полуночи." }, price: 4.2, img: "linear-gradient(135deg,#4a2a16,#9c5a2a 60%,#e0a050)" },
  ],
};

export interface SubTab { id: string; code: string; label: Loc }
export const SUB_TABS: SubTab[] = [
  { id: "menu", code: "3.1", label: { uz: "Menyu", ru: "Меню" } },
  { id: "dekor", code: "3.2", label: { uz: "Bezaklar", ru: "Декор" } },
  { id: "extras", code: "3.3", label: { uz: "Qo'shimchalar", ru: "Дополнения" } },
  { id: "uebersicht", code: "3.4", label: { uz: "Umumiy ko'rinish", ru: "Обзор" } },
];

export const CAT_META: Record<string, { heading: Loc; sub: Loc }> = {
  menu: { heading: { uz: "Menyuni tanlang", ru: "Выберите меню" }, sub: { uz: "Standart ichimlik paketi allaqachon kiritilgan. Taom va ichimliklarni xohishingizga ko'ra qo'shing.", ru: "Стандартный пакет напитков уже включён. Добавьте блюда и напитки по желанию." } },
  dekor: { heading: { uz: "Bezaklarni tanlang", ru: "Выберите декор" }, sub: { uz: "Tadbiringizga muhit baxsh etadigan gul, yoritish va stol bezaklari.", ru: "Цветы, свет и декор столов, создающие атмосферу вашего события." } },
  extras: { heading: { uz: "Qo'shimchalar va alohida lahzalar", ru: "Дополнения и яркие детали" }, sub: { uz: "Tadbiringizni unutilmas qiladigan maxsus tafsilotlar.", ru: "Особые детали, которые сделают ваше событие незабываемым." } },
};

export interface MethodItem { id: string; label: Loc; desc: Loc; icon: string }
export const METHODS: MethodItem[] = [
  { id: "rueckruf", label: { uz: "Qayta qo'ng'iroq", ru: "Обратный звонок" }, desc: { uz: "Sizga qulay vaqtda qo'ng'iroq qilamiz.", ru: "Позвоним в удобное вам время." }, icon: "phone" },
  { id: "besichtigung", label: { uz: "Joyni ko'rish", ru: "Просмотр площадки" }, desc: { uz: "Joyni o'z ko'zingiz bilan ko'ring.", ru: "Осмотрите площадку на месте." }, icon: "pin" },
];

export interface Quickstart { id: string; label: Loc }
export const QUICKSTARTS: Quickstart[] = [
  { id: "h80", label: { uz: "Tezkor: To'y (80 kishi)", ru: "Быстрый старт: Свадьба (80 чел.)" } },
  { id: "h150", label: { uz: "Tezkor: To'y (150 kishi)", ru: "Быстрый старт: Свадьба (150 чел.)" } },
  { id: "firma", label: { uz: "Tezkor: Korporativ tadbir", ru: "Быстрый старт: Корпоратив" } },
];
