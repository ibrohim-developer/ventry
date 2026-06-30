export type EventStatus = "scheduled" | "ongoing" | "completed" | "cancelled";

export type EventRow = {
  id: string;
  name: string;
  date: string;
  location: string;
  guests: number;
  status: EventStatus;
};

export const events: EventRow[] = [
  {
    id: "EVT-001",
    name: "Akmal & Zarina wedding",
    date: "2026-06-12",
    location: "Toshkent — Rohat Toyxona",
    guests: 320,
    status: "scheduled",
  },
  {
    id: "EVT-002",
    name: "Dev Conference 2026",
    date: "2026-05-28",
    location: "Toshkent — Inha Hall",
    guests: 180,
    status: "ongoing",
  },
  {
    id: "EVT-003",
    name: "Birthday — Madina 25",
    date: "2026-05-10",
    location: "Samarqand — Registon Cafe",
    guests: 60,
    status: "completed",
  },
  {
    id: "EVT-004",
    name: "Corporate retreat",
    date: "2026-05-02",
    location: "Charvoq — Lakeview",
    guests: 45,
    status: "cancelled",
  },
  {
    id: "EVT-005",
    name: "Nikoh — Bobur & Sevara",
    date: "2026-07-04",
    location: "Toshkent — Atlas Hall",
    guests: 410,
    status: "scheduled",
  },
];

export type LocationRow = {
  id: string;
  name: string;
  city: string;
  address: string;
  capacity: number;
  bookings: number;
};

export const locations: LocationRow[] = [
  {
    id: "LOC-001",
    name: "Rohat Toyxona",
    city: "Toshkent",
    address: "Mirzo Ulugʻbek tumani, 15-uy",
    capacity: 500,
    bookings: 24,
  },
  {
    id: "LOC-002",
    name: "Atlas Hall",
    city: "Toshkent",
    address: "Yunusobod, Amir Temur 22",
    capacity: 450,
    bookings: 18,
  },
  {
    id: "LOC-003",
    name: "Registon Cafe",
    city: "Samarqand",
    address: "Registon ko'chasi, 8",
    capacity: 120,
    bookings: 9,
  },
  {
    id: "LOC-004",
    name: "Lakeview",
    city: "Charvoq",
    address: "Charvoq suv ombori, 3",
    capacity: 80,
    bookings: 5,
  },
  {
    id: "LOC-005",
    name: "Inha Hall",
    city: "Toshkent",
    address: "Inha University campus",
    capacity: 250,
    bookings: 14,
  },
];

// Audit trail of every change made to events. `from`/`to` are null when the
// field has no value on that side (created rows have no "before", deleted rows
// have no "after").
export type ChangelogAction = "created" | "edited" | "deleted";

export type ChangelogFieldChange = {
  field: string;
  from: string | null;
  to: string | null;
};

export type ChangelogEntry = {
  id: string;
  action: ChangelogAction;
  event: string;
  venue: string;
  manager: string;
  initials: string;
  at: string; // ISO timestamp
  changes: ChangelogFieldChange[];
};

export const changelog: ChangelogEntry[] = [
  {
    id: "LOG-001",
    action: "edited",
    event: "Registon Charity Gala",
    venue: "Registon View Banquet",
    manager: "Nodira A.",
    initials: "NA",
    at: "2026-06-18T14:32:00",
    changes: [
      { field: "Date", from: "Jul 2, 2026", to: "Jul 9, 2026" },
      { field: "Time slot", from: "Morning", to: "Evening" },
      { field: "Guests", from: "400", to: "450" },
      { field: "Menu", from: "3-course plated", to: "Gala dinner · 4-course" },
    ],
  },
  {
    id: "LOG-002",
    action: "created",
    event: "Q3 Partner Dinner",
    venue: "Studio Loft",
    manager: "Timur E.",
    initials: "TE",
    at: "2026-06-18T11:05:00",
    changes: [
      { field: "Date", from: null, to: "Jul 4, 2026" },
      { field: "Time slot", from: null, to: "Evening" },
      { field: "Guests", from: null, to: "90" },
      { field: "Menu", from: null, to: "Standing reception" },
    ],
  },
  {
    id: "LOG-003",
    action: "edited",
    event: "Tashkent Tech Summit",
    venue: "Grand Mirzo Hall",
    manager: "Nodira A.",
    initials: "NA",
    at: "2026-06-17T16:48:00",
    changes: [
      { field: "Guests", from: "250", to: "280" },
      { field: "Status", from: "Reviewing", to: "Confirmed" },
    ],
  },
  {
    id: "LOG-004",
    action: "deleted",
    event: "Summer Rooftop Mixer",
    venue: "Spreelounge Terrace",
    manager: "Timur E.",
    initials: "TE",
    at: "2026-06-16T09:21:00",
    changes: [
      { field: "Date", from: "Jun 27, 2026", to: null },
      { field: "Guests", from: "120", to: null },
      { field: "Reason", from: "Double booking", to: null },
    ],
  },
  {
    id: "LOG-005",
    action: "created",
    event: "Karimova Wedding",
    venue: "Spreelounge Terrace",
    manager: "Nodira A.",
    initials: "NA",
    at: "2026-06-15T13:10:00",
    changes: [
      { field: "Date", from: null, to: "Jul 16, 2026" },
      { field: "Time slot", from: null, to: "Evening" },
      { field: "Guests", from: null, to: "160" },
      { field: "Corporate", from: null, to: "No" },
    ],
  },
  {
    id: "LOG-006",
    action: "edited",
    event: "Product Launch — SaidLabs",
    venue: "Grand Mirzo Hall",
    manager: "Timur E.",
    initials: "TE",
    at: "2026-06-15T10:02:00",
    changes: [
      { field: "Time slot", from: "Evening", to: "Morning" },
      { field: "Menu", from: "Business buffet", to: "Standing reception" },
    ],
  },
];

export type BookingRequestStatus =
  | "new"
  | "reviewing"
  | "quoted"
  | "confirmed"
  | "declined";

export type BookingRequestSlot = "morning" | "evening";

export type BookingRequestRow = {
  id: string;
  name: string;
  initials: string;
  occasion: string;
  date: string;
  slot: BookingRequestSlot;
  slotTime: string;
  guests: number;
  status: BookingRequestStatus;
  submittedAt: string;
  ago: { value: number; unit: "hour" | "day" };
  phone: string;
  menu: string;
  tech: string;
  total: number;
  note: string;
};

export const bookingRequests: BookingRequestRow[] = [
  {
    id: "REQ-001",
    name: "Aziza Karimova",
    initials: "AK",
    occasion: "Wedding reception",
    date: "2026-07-09",
    slot: "evening",
    slotTime: "17:00 – 23:00",
    guests: 160,
    status: "new",
    submittedAt: "2026-06-18T09:24",
    ago: { value: 2, unit: "hour" },
    phone: "+998 90 112 23 34",
    menu: "3-course plated",
    tech: "Stage lighting + PA system",
    total: 240000000,
    note: "Looking for a warm evening reception with terrace access for an outdoor ceremony before dinner. Vegetarian menu options important.",
  },
  {
    id: "REQ-002",
    name: "Tashkent Tech Co.",
    initials: "TT",
    occasion: "Corporate summit",
    date: "2026-06-22",
    slot: "morning",
    slotTime: "09:00 – 14:00",
    guests: 280,
    status: "reviewing",
    submittedAt: "2026-06-18T06:10",
    ago: { value: 5, unit: "hour" },
    phone: "+998 71 200 40 40",
    menu: "Business buffet",
    tech: "Keynote stage, 2 projectors, AV crew",
    total: 360000000,
    note: "Annual partner summit with keynote stage, two breakout rooms and full-day catering. AV support required.",
  },
  {
    id: "REQ-003",
    name: "Daniyor Bekmurodov",
    initials: "DB",
    occasion: "Milestone birthday",
    date: "2026-07-04",
    slot: "evening",
    slotTime: "18:00 – 24:00",
    guests: 90,
    status: "quoted",
    submittedAt: "2026-06-17T19:48",
    ago: { value: 1, unit: "day" },
    phone: "+998 91 778 89 90",
    menu: "Fingerfood & bar",
    tech: "DJ booth + dance lighting",
    total: 110000000,
    note: "50th birthday, relaxed standing format with DJ. Would like a signature cocktail bar.",
  },
  {
    id: "REQ-004",
    name: "Laylo Hamidova",
    initials: "LH",
    occasion: "Gala dinner",
    date: "2026-07-09",
    slot: "evening",
    slotTime: "19:00 – 23:30",
    guests: 450,
    status: "confirmed",
    submittedAt: "2026-06-16T14:02",
    ago: { value: 2, unit: "day" },
    phone: "+998 90 556 67 78",
    menu: "Gala dinner · 4-course",
    tech: "Main stage, LED wall, full AV",
    total: 550000000,
    note: "Charity gala with stage, auction segment and plated four-course dinner. Confirmed and contracted.",
  },
  {
    id: "REQ-005",
    name: "Otabek Saidov",
    initials: "OS",
    occasion: "Product launch",
    date: "2026-06-28",
    slot: "morning",
    slotTime: "10:00 – 14:00",
    guests: 120,
    status: "new",
    submittedAt: "2026-06-15T11:30",
    ago: { value: 3, unit: "day" },
    phone: "+998 93 121 23 43",
    menu: "Standing reception",
    tech: "Demo stage, live-stream rig, strong wifi",
    total: 140000000,
    note: "Press-facing launch with demo stage and welcome coffee. Needs strong wifi and live-stream capability.",
  },
  {
    id: "REQ-006",
    name: "Vohidov oilasi",
    initials: "VO",
    occasion: "Anniversary",
    date: "2026-07-12",
    slot: "evening",
    slotTime: "17:30 – 22:00",
    guests: 60,
    status: "declined",
    submittedAt: "2026-06-14T16:20",
    ago: { value: 4, unit: "day" },
    phone: "+998 97 909 01 01",
    menu: "3-course plated",
    tech: "Basic PA + microphone",
    total: 60000000,
    note: "Date no longer available — hall booked for the requested evening. Offered alternative declined by guest.",
  },
];

export type CustomerRow = {
  id: string;
  name: string;
  email: string;
  phone: string;
  bookings: number;
  joined: string;
};

export const customers: CustomerRow[] = [
  {
    id: "CUS-001",
    name: "Asror Karimov",
    email: "asror@example.com",
    phone: "+998 90 123 45 67",
    bookings: 4,
    joined: "2025-09-12",
  },
  {
    id: "CUS-002",
    name: "Dilshod Saidov",
    email: "dilshod@example.com",
    phone: "+998 91 222 33 44",
    bookings: 2,
    joined: "2025-11-03",
  },
  {
    id: "CUS-003",
    name: "Madina Yuldasheva",
    email: "madina@example.com",
    phone: "+998 99 555 77 88",
    bookings: 1,
    joined: "2026-01-22",
  },
  {
    id: "CUS-004",
    name: "Bobur Tursunov",
    email: "bobur@example.com",
    phone: "+998 93 444 66 99",
    bookings: 7,
    joined: "2024-12-01",
  },
  {
    id: "CUS-005",
    name: "Sevara Komilova",
    email: "sevara@example.com",
    phone: "+998 97 111 22 33",
    bookings: 3,
    joined: "2025-06-14",
  },
];
