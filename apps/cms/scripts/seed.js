/**
 * Seed script — run with `pnpm --filter cms run seed`.
 * Boots Strapi, then upserts cities, amenities, venues, locations, and events.
 * Idempotent: existing rows (matched by slug or name) are skipped.
 */

const { createStrapi, compileStrapi } = require("@strapi/strapi");
const fs = require("fs");
const path = require("path");
const os = require("os");

const CITIES = [
  { name: "Toshkent", slug: "toshkent", region: "Toshkent" },
  { name: "Samarqand", slug: "samarqand", region: "Samarqand" },
  { name: "Buxoro", slug: "buxoro", region: "Buxoro" },
];

const AMENITIES = [
  { name: "Avtoturargoh", slug: "avtoturargoh", icon: "parking" },
  { name: "Oshxona", slug: "oshxona", icon: "kitchen" },
  { name: "Ovoz tizimi", slug: "ovoz-tizimi", icon: "sound" },
  { name: "Proyektor", slug: "proyektor", icon: "projector" },
  { name: "Sahna", slug: "sahna", icon: "stage" },
  { name: "Kondisioner", slug: "kondisioner", icon: "ac" },
];

const LOCATIONS = [
  { name: "Royal Palace Hall", citySlug: "toshkent", address: "Amir Temur shoh koʻchasi, 12", capacity: 600, bookings: 24, image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1600&q=80" },
  { name: "Bahor Restaurant", citySlug: "toshkent", address: "Mustaqillik shoh koʻchasi, 5", capacity: 120, bookings: 11, image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80" },
  { name: "Inha Conference Hall", citySlug: "toshkent", address: "Ziyolilar koʻchasi, 9", capacity: 200, bookings: 6, image: "https://images.unsplash.com/photo-1431540015161-0bf868a2d407?w=1600&q=80" },
  { name: "Registon View Banquet", citySlug: "samarqand", address: "Registon maydoni yaqinida", capacity: 500, bookings: 18, image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1600&q=80" },
  { name: "Silk Road Cafe", citySlug: "samarqand", address: "Toshkent koʻchasi, 22", capacity: 80, bookings: 9, image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1600&q=80" },
  { name: "Lyabi Hauz Garden", citySlug: "buxoro", address: "Lyabi Hauz yaqinida", capacity: 250, bookings: 7, image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1600&q=80" },
];

const EVENTS = [
  { name: "Aziz & Malika Wedding", locationName: "Royal Palace Hall", eventDate: "2026-06-14", timeSlot: "pm", guests: 420, status: "scheduled" },
  { name: "TechUz Annual Conference", locationName: "Inha Conference Hall", eventDate: "2026-06-02", timeSlot: "am", guests: 180, status: "scheduled" },
  { name: "Bahor Corporate Dinner", locationName: "Bahor Restaurant", eventDate: "2026-05-28", timeSlot: "pm", guests: 90, status: "ongoing" },
  { name: "Sarvar Birthday Party", locationName: "Silk Road Cafe", eventDate: "2026-05-20", timeSlot: "pm", guests: 55, status: "completed" },
  { name: "Registon Charity Gala", locationName: "Registon View Banquet", eventDate: "2026-07-09", timeSlot: "pm", guests: 350, status: "scheduled" },
  { name: "Buxoro Heritage Night", locationName: "Lyabi Hauz Garden", eventDate: "2026-04-30", timeSlot: "pm", guests: 200, status: "completed" },
  { name: "Postponed Engagement", locationName: "Royal Palace Hall", eventDate: "2026-05-10", timeSlot: "am", guests: 250, status: "cancelled" },
];

// Menus offered by each location. `name` is unique per location.
// `items` is newline-separated (rendered as a bullet list in the picker).
const MENUS = [
  // Lyabi Hauz Garden (Buxoro)
  {
    locationName: "Lyabi Hauz Garden",
    name: "Light Buffet",
    description: "Easy finger-food for receptions.",
    items: "Cola & Fanta\nMineral water\nMini sandwiches\nFresh salad\nFruit platter\nCake",
    pricePerPerson: null,
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=1200&q=80",
  },
  {
    locationName: "Lyabi Hauz Garden",
    name: "Classic Uzbek Dinner",
    description: "Traditional plov, kebab and side dishes.",
    items: "Plov\nLamb shashlik\nNon (bread)\nAchichuk salad\nGreen tea\nFresh fruit",
    pricePerPerson: 45,
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80",
  },
  {
    locationName: "Lyabi Hauz Garden",
    name: "Premium Wedding Menu",
    description: "Full multi-course menu for large celebrations.",
    items: "Beshbarmak\nManti\nLagman\nMixed kebab platter\nSomsa\nFresh salads\nIce cream\nWine & juices",
    pricePerPerson: 90,
    image: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=1200&q=80",
  },

  // Royal Palace Hall (Toshkent)
  {
    locationName: "Royal Palace Hall",
    name: "Royal Dinner",
    description: "Multi-course dinner with full table service.",
    items: "Beshbarmak\nLamb chops\nMixed kebab\nManti\nSeasonal salads\nDessert selection\nTea & coffee",
    pricePerPerson: 70,
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?w=1200&q=80",
  },
  {
    locationName: "Royal Palace Hall",
    name: "Royal Wedding Feast",
    description: "Top-tier menu for weddings.",
    items: "Caviar starter\nLagman\nWhole roasted lamb\nManti & somsa\nPremium salads\nWedding cake\nWine, juices, mocktails",
    pricePerPerson: 130,
    image: "https://images.unsplash.com/photo-1464195244916-405fa0a82545?w=1200&q=80",
  },

  // Bahor Restaurant (Toshkent)
  {
    locationName: "Bahor Restaurant",
    name: "Business Lunch",
    description: "Quick lunch menu for corporate gatherings.",
    items: "Cream soup\nGrilled chicken\nVegetable salad\nBread basket\nJuice & water\nTea & coffee",
    pricePerPerson: 25,
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=1200&q=80",
  },
  {
    locationName: "Bahor Restaurant",
    name: "Evening Set Menu",
    description: "Three-course dinner with starter, main and dessert.",
    items: "Starter platter\nGrilled lamb or fish\nSeasonal vegetables\nDessert of the day\nTea & coffee",
    pricePerPerson: 55,
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=1200&q=80",
  },

  // Inha Conference Hall (Toshkent)
  {
    locationName: "Inha Conference Hall",
    name: "Coffee Break",
    description: "Light snacks and drinks between sessions.",
    items: "Espresso & filter coffee\nTea selection\nPastries & cookies\nFresh fruit\nMineral water",
    pricePerPerson: 12,
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1200&q=80",
  },
  {
    locationName: "Inha Conference Hall",
    name: "Conference Buffet",
    description: "Buffet lunch suitable for full-day events.",
    items: "Soup of the day\nGrilled chicken & beef\nVegetable sides\nFresh salads\nBread basket\nCake & coffee",
    pricePerPerson: 35,
    image: "https://images.unsplash.com/photo-1555244162-803834f70033?w=1200&q=80",
  },

  // Registon View Banquet (Samarqand)
  {
    locationName: "Registon View Banquet",
    name: "Heritage Menu",
    description: "Traditional Samarqand specialities.",
    items: "Samarqand plov\nShurpa soup\nLamb kebab\nManti\nNon (bread)\nFresh salads\nGreen tea\nSeasonal fruit",
    pricePerPerson: 55,
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1200&q=80",
  },
  {
    locationName: "Registon View Banquet",
    name: "Gala Dinner",
    description: "Five-course dinner for large gala events.",
    items: "Cold starter platter\nShurpa soup\nGrilled fish\nRoasted lamb\nDessert trio\nWine selection",
    pricePerPerson: 110,
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&q=80",
  },

  // Silk Road Cafe (Samarqand)
  {
    locationName: "Silk Road Cafe",
    name: "Cafe Set",
    description: "Simple set menu for small gatherings.",
    items: "Soup\nGrilled chicken\nVegetable salad\nBread basket\nTea & coffee",
    pricePerPerson: 20,
    image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=1200&q=80",
  },
];

// Tech / equipment offered by each location.
// `isIncluded` items render in the "Already included" banner; others appear as selectable cards.
const TECH_ITEMS = [
  // Lyabi Hauz Garden — outdoor venue
  { locationName: "Lyabi Hauz Garden", name: "Outdoor Sound System", description: "Wireless speakers & microphones for outdoor use.", isIncluded: true },
  { locationName: "Lyabi Hauz Garden", name: "String Lights", description: "Warm-white string lights across the garden.", isIncluded: true },
  { locationName: "Lyabi Hauz Garden", name: "Mobile Stage", description: "Modular outdoor stage with steps.", pricePerUnit: 450, image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&q=80" },
  { locationName: "Lyabi Hauz Garden", name: "Moving Lights", description: "Professional moving heads for evening events.", pricePerUnit: 180, image: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200&q=80" },
  { locationName: "Lyabi Hauz Garden", name: "Confetti Cannon", description: "Effect-style confetti cannon on cue.", pricePerUnit: 75 },
  { locationName: "Lyabi Hauz Garden", name: "Extra Standing Tables", description: "Standing tables with white covers.", pricePerUnit: 35 },

  // Royal Palace Hall
  { locationName: "Royal Palace Hall", name: "Premium Sound System", description: "Line-array speakers & wireless microphones.", isIncluded: true },
  { locationName: "Royal Palace Hall", name: "Stage Lighting", description: "Programmable LED stage lighting.", isIncluded: true },
  { locationName: "Royal Palace Hall", name: "DJ Booth & Equipment", description: "Full DJ setup with controller and monitors.", pricePerUnit: 850, image: "https://images.unsplash.com/photo-1571266028243-d220bc562c47?w=1200&q=80" },
  { locationName: "Royal Palace Hall", name: "Smoke Machine", description: "Low-fog smoke machine for effects.", pricePerUnit: 120 },
  { locationName: "Royal Palace Hall", name: "Photo Booth", description: "Self-service photo booth with props.", pricePerUnit: 350, image: "https://images.unsplash.com/photo-1502635385003-ee1e6a1a742d?w=1200&q=80" },

  // Bahor Restaurant
  { locationName: "Bahor Restaurant", name: "Microphone & Speakers", description: "Wireless microphone & ceiling speakers.", isIncluded: true },
  { locationName: "Bahor Restaurant", name: "Projector & Screen", description: "Full-HD projector with pull-down screen.", pricePerUnit: 200, image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1200&q=80" },
  { locationName: "Bahor Restaurant", name: "Live Music", description: "Acoustic duo for evening events.", pricePerUnit: 600, image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200&q=80" },

  // Inha Conference Hall — conference-friendly defaults included
  { locationName: "Inha Conference Hall", name: "Beamer & Screen", description: "Full-HD beamer with motorised screen.", isIncluded: true },
  { locationName: "Inha Conference Hall", name: "Wireless Microphone", description: "Handheld wireless microphone.", isIncluded: true },
  { locationName: "Inha Conference Hall", name: "Flipchart & Markers", description: "Flipchart, paper and marker set.", isIncluded: true },
  { locationName: "Inha Conference Hall", name: "Conference Camera", description: "PTZ camera for hybrid sessions.", pricePerUnit: 300, image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=1200&q=80" },
  { locationName: "Inha Conference Hall", name: "Translation Booth", description: "Single-language interpretation booth.", pricePerUnit: 950, image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1200&q=80" },
  { locationName: "Inha Conference Hall", name: "Lectern with Mic", description: "Wooden lectern with gooseneck microphone.", pricePerUnit: 90 },

  // Registon View Banquet
  { locationName: "Registon View Banquet", name: "Sound System", description: "Speakers & wireless microphones for banquet.", isIncluded: true },
  { locationName: "Registon View Banquet", name: "Decorative Lighting", description: "Warm uplighting around the hall.", isIncluded: true },
  { locationName: "Registon View Banquet", name: "Live Band Stage", description: "Full stage setup for live band.", pricePerUnit: 700, image: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?w=1200&q=80" },
  { locationName: "Registon View Banquet", name: "LED Wall", description: "3×2m modular LED wall.", pricePerUnit: 950, image: "https://images.unsplash.com/photo-1518972559570-7cc1309f3229?w=1200&q=80" },

  // Silk Road Cafe
  { locationName: "Silk Road Cafe", name: "Bluetooth Speaker", description: "Compact Bluetooth speaker with mic.", isIncluded: true },
  { locationName: "Silk Road Cafe", name: "Acoustic Guitarist", description: "Live acoustic guitarist for the evening.", pricePerUnit: 250, image: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=1200&q=80" },
];

const VENUES = [
  { title: "Royal Palace Toʻyxonasi", slug: "royal-palace-toyxonasi", venueType: "wedding_hall", citySlug: "toshkent", capacityMin: 200, capacityMax: 600, priceFrom: 12000000, lat: 41.311081, lng: 69.240562, addressLine: "Amir Temur shoh koʻchasi, 12" },
  { title: "Bahor Restorani", slug: "bahor-restorani", venueType: "restaurant_cafe", citySlug: "toshkent", capacityMin: 30, capacityMax: 120, priceFrom: 1500000, lat: 41.327, lng: 69.282, addressLine: "Mustaqillik shoh koʻchasi, 5" },
  { title: "Inha Conference Hall", slug: "inha-conference-hall", venueType: "conference", citySlug: "toshkent", capacityMin: 20, capacityMax: 200, priceFrom: 3000000, lat: 41.355, lng: 69.286, addressLine: "Ziyolilar koʻchasi, 9" },
  { title: "Registon View Banquet", slug: "registon-view-banquet", venueType: "wedding_hall", citySlug: "samarqand", capacityMin: 150, capacityMax: 500, priceFrom: 9000000, lat: 39.654, lng: 66.975, addressLine: "Registon maydoni yaqinida" },
  { title: "Silk Road Cafe", slug: "silk-road-cafe", venueType: "restaurant_cafe", citySlug: "samarqand", capacityMin: 20, capacityMax: 80, priceFrom: 900000, lat: 39.661, lng: 66.969 },
  { title: "Lyabi Hauz Garden", slug: "lyabi-hauz-garden", venueType: "outdoor", citySlug: "buxoro", capacityMin: 50, capacityMax: 250, priceFrom: 4500000, lat: 39.774, lng: 64.422, addressLine: "Lyabi Hauz yaqinida" },
  { title: "Buxoro Business Center", slug: "buxoro-business-center", venueType: "conference", citySlug: "buxoro", capacityMin: 15, capacityMax: 100, priceFrom: 2000000, lat: 39.772, lng: 64.428 },
  { title: "Chimgan Eco Resort", slug: "chimgan-eco-resort", venueType: "outdoor", citySlug: "toshkent", capacityMin: 30, capacityMax: 200, priceFrom: 6000000, lat: 41.541, lng: 70.013 },
  { title: "Diyora Banquet Hall", slug: "diyora-banquet-hall", venueType: "wedding_hall", citySlug: "toshkent", capacityMin: 120, capacityMax: 400, priceFrom: 8500000, lat: 41.286, lng: 69.203 },
  { title: "Caravan Cafe", slug: "caravan-cafe", venueType: "restaurant_cafe", citySlug: "buxoro", capacityMin: 10, capacityMax: 60, priceFrom: 700000, lat: 39.776, lng: 64.418 },
];

async function uploadFromUrl(strapi, url, fileName) {
  const existing = await strapi.db
    .query("plugin::upload.file")
    .findOne({ where: { name: fileName } });
  if (existing) return existing;

  const res = await fetch(url).catch(() => null);
  if (!res || !res.ok) {
    console.warn(`image skipped, download failed ${res ? res.status : "ERR"}: ${url}`);
    return null;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  const ext = (res.headers.get("content-type") || "image/jpeg").split("/")[1].split(";")[0] || "jpg";
  const tmpPath = path.join(os.tmpdir(), `${Date.now()}-${fileName}.${ext}`);
  fs.writeFileSync(tmpPath, buf);

  try {
    const [file] = await strapi.plugin("upload").service("upload").upload({
      data: {},
      files: {
        filepath: tmpPath,
        originalFilename: `${fileName}.${ext}`,
        mimetype: res.headers.get("content-type") || "image/jpeg",
        size: buf.length,
      },
    });
    return file;
  } finally {
    try { fs.unlinkSync(tmpPath); } catch {}
  }
}

// Demo owner that all seeded dashboard/storefront data is assigned to, so the
// tenant-scoped dashboard is viewable by logging in as this user. Seed runs
// without a request context, so the tenant-scope middleware does not stamp
// `owner` automatically here — we set it explicitly.
async function ensureDemoOwner(strapi) {
  const email = "owner@ventry.uz";
  const existing = await strapi.db
    .query("plugin::users-permissions.user")
    .findOne({ where: { email } });
  if (existing) return existing.id;

  const role = await strapi.db
    .query("plugin::users-permissions.role")
    .findOne({ where: { type: "authenticated" } });
  const created = await strapi.plugin("users-permissions").service("user").add({
    username: email,
    email,
    password: "owner1234",
    confirmed: true,
    blocked: false,
    provider: "local",
    role: role?.id,
    fullName: "Demo Owner",
  });
  console.log(`demo owner: ${email} (password: owner1234)`);
  return created.id;
}

async function run(strapi) {
  const ownerId = await ensureDemoOwner(strapi);
  const cityIdBySlug = {};
  for (const c of CITIES) {
    const existing = await strapi.db.query("api::city.city").findOne({ where: { slug: c.slug } });
    if (existing) { cityIdBySlug[c.slug] = existing.id; continue; }
    const created = await strapi.entityService.create("api::city.city", { data: c });
    cityIdBySlug[c.slug] = created.id;
    console.log("city:", c.slug);
  }

  for (const a of AMENITIES) {
    const existing = await strapi.db.query("api::amenity.amenity").findOne({ where: { slug: a.slug } });
    if (existing) continue;
    await strapi.entityService.create("api::amenity.amenity", { data: a });
    console.log("amenity:", a.slug);
  }

  for (const v of VENUES) {
    const existing = await strapi.db
      .query("api::venue.venue")
      .findOne({ where: { slug: v.slug }, populate: { owner: true } });
    if (existing) {
      if (!existing.owner) {
        await strapi.entityService.update("api::venue.venue", existing.id, {
          data: { owner: ownerId },
        });
        console.log("venue owner backfilled:", v.slug);
      }
      continue;
    }
    await strapi.entityService.create("api::venue.venue", {
      data: {
        title: v.title,
        slug: v.slug,
        venueType: v.venueType,
        capacityMin: v.capacityMin,
        capacityMax: v.capacityMax,
        priceFrom: v.priceFrom,
        currency: "UZS",
        location: {
          city: CITIES.find((c) => c.slug === v.citySlug)?.name,
          addressLine: v.addressLine,
          lat: v.lat,
          lng: v.lng,
        },
        city: cityIdBySlug[v.citySlug],
        status: "published",
        owner: ownerId,
      },
    });
    console.log("venue:", v.slug);
  }

  const locationIdByName = {};
  for (const l of LOCATIONS) {
    const slug = l.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    let coverPhotoId = null;
    if (l.image) {
      const file = await uploadFromUrl(strapi, l.image, `location-${slug}`);
      coverPhotoId = file?.id ?? null;
    }

    const existing = await strapi.db
      .query("api::location.location")
      .findOne({ where: { name: l.name }, populate: { coverPhoto: true, owner: true } });
    if (existing) {
      locationIdByName[l.name] = existing.id;
      const patch = {};
      if (coverPhotoId && !existing.coverPhoto) patch.coverPhoto = coverPhotoId;
      if (!existing.owner) patch.owner = ownerId;
      if (Object.keys(patch).length) {
        await strapi.entityService.update("api::location.location", existing.id, {
          data: patch,
        });
        console.log("location updated:", l.name);
      }
      continue;
    }
    const created = await strapi.entityService.create("api::location.location", {
      data: {
        name: l.name,
        address: l.address,
        capacity: l.capacity,
        bookings: l.bookings,
        city: cityIdBySlug[l.citySlug],
        ...(coverPhotoId && { coverPhoto: coverPhotoId }),
        owner: ownerId,
      },
    });
    locationIdByName[l.name] = created.id;
    console.log("location:", l.name);
  }

  for (const e of EVENTS) {
    const existing = await strapi.db
      .query("api::event.event")
      .findOne({ where: { name: e.name }, populate: { owner: true } });
    if (existing) {
      // Backfill fields added after rows were first created.
      const patch = {};
      if (!existing.timeSlot) patch.timeSlot = e.timeSlot;
      if (!existing.owner) patch.owner = ownerId;
      if (Object.keys(patch).length) {
        await strapi.entityService.update("api::event.event", existing.id, {
          data: patch,
        });
        console.log("event updated:", e.name);
      }
      continue;
    }
    await strapi.entityService.create("api::event.event", {
      data: {
        name: e.name,
        eventDate: e.eventDate,
        timeSlot: e.timeSlot,
        guests: e.guests,
        status: e.status,
        location: locationIdByName[e.locationName],
        owner: ownerId,
      },
    });
    console.log("event:", e.name);
  }

  const slugify = (s) =>
    s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  for (const m of MENUS) {
    const locationId = locationIdByName[m.locationName];
    if (!locationId) {
      console.warn("menu skipped, unknown location:", m.locationName, "/", m.name);
      continue;
    }

    let imageId = null;
    if (m.image) {
      const file = await uploadFromUrl(
        strapi,
        m.image,
        `menu-${slugify(m.locationName)}-${slugify(m.name)}`,
      );
      imageId = file?.id ?? null;
    }

    const existing = await strapi.db
      .query("api::menu.menu")
      .findOne({ where: { name: m.name, location: locationId }, populate: { image: true, owner: true } });
    if (existing) {
      const patch = {};
      if (imageId && !existing.image) patch.image = imageId;
      if (!existing.owner) patch.owner = ownerId;
      if (Object.keys(patch).length) {
        await strapi.entityService.update("api::menu.menu", existing.id, {
          data: patch,
        });
        console.log("menu updated:", m.locationName, "/", m.name);
      }
      continue;
    }
    await strapi.entityService.create("api::menu.menu", {
      data: {
        name: m.name,
        description: m.description,
        items: m.items,
        pricePerPerson: m.pricePerPerson,
        location: locationId,
        ...(imageId && { image: imageId }),
        owner: ownerId,
      },
    });
    console.log("menu:", m.locationName, "/", m.name);
  }

  for (const t of TECH_ITEMS) {
    const locationId = locationIdByName[t.locationName];
    if (!locationId) {
      console.warn("tech-item skipped, unknown location:", t.locationName, "/", t.name);
      continue;
    }

    let imageId = null;
    if (t.image) {
      const file = await uploadFromUrl(
        strapi,
        t.image,
        `tech-${slugify(t.locationName)}-${slugify(t.name)}`,
      );
      imageId = file?.id ?? null;
    }

    const existing = await strapi.db
      .query("api::tech-item.tech-item")
      .findOne({ where: { name: t.name, location: locationId }, populate: { image: true, owner: true } });
    if (existing) {
      const patch = {};
      if (imageId && !existing.image) patch.image = imageId;
      if (!existing.owner) patch.owner = ownerId;
      if (Object.keys(patch).length) {
        await strapi.entityService.update("api::tech-item.tech-item", existing.id, {
          data: patch,
        });
        console.log("tech-item updated:", t.locationName, "/", t.name);
      }
      continue;
    }
    await strapi.entityService.create("api::tech-item.tech-item", {
      data: {
        name: t.name,
        description: t.description,
        pricePerUnit: t.pricePerUnit ?? null,
        isIncluded: t.isIncluded ?? false,
        location: locationId,
        ...(imageId && { image: imageId }),
        owner: ownerId,
      },
    });
    console.log("tech-item:", t.locationName, "/", t.name);
  }

  console.log("seed done.");
}

(async () => {
  const appContext = await compileStrapi();
  const app = await createStrapi(appContext).load();
  try {
    await run(app);
  } finally {
    await app.destroy();
  }
  process.exit(0);
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
