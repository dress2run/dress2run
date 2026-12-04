"use strict";

/* =========================================================
   All text in one place, in French and English
   ========================================================= */
const TEXT = {
  fr: {
    tagline: "Quelle tenue aujourd'hui ?",
    langLabel: "Langue",
    cityLabel: "Ville",
    searchButton: "Voir",
    coldLabel: "Ton ressenti",
    cold: "Frileux",
    notCold: "Pas frileux",
    sessionLabel: "Ta séance",
    sessions: { easy: "Facile", intense: "Intense", long: "Longue", race: "Compét" },
    recentLabel: "Villes récentes",
    useLocation: "Ma position",
    useLocationHint: "Utiliser ma position",
    myLocation: "Ta position",
    welcomeTitle: "Prêt à courir ?",
    welcomeText: "Pour savoir quoi mettre, utilise ta position. Tu peux aussi taper une ville ci-dessus.",
    welcomeTextNoGeo: "Pour savoir quoi mettre, tape une ville ci-dessus.",
    welcomeButton: "Utiliser ma position",
    loading: "Je regarde la météo…",
    locating: "Je cherche ta position…",
    feelsLike: (t) => `Ressenti ${t} °C`,
    humidity: "Humidité",
    wind: "Vent",
    rain: "Pluie aujourd'hui",
    outfitTitle: "Ta tenue pour courir",
    adjusted: (from, to, reasons) => `Ressenti ${from} °C → Ajusté à ${to} °C (${reasons})`,
    reasonCold: "frileux",
    reasonSession: { intense: "intense", long: "sortie longue", race: "compét" },
    fuelButton: "Ton carburant avec Fuel2Run",
    fuelText: "Ta tenue est prête… et ton carburant ? Fuel2Run, ton partenaire pour planifier glucides et hydratation jusqu'à l'arrivée.",
    tipsTitle: "Conseils",
    tips: {
      raceDrink: "Hydrate-toi bien la veille et le matin, puis aux ravitaillements",
      raceFood: "Repas léger et habituel 2 à 3 h avant le départ ; rien de nouveau le jour J",
      raceLayer: "Garde un vieux haut au départ, à jeter quand tu pars",
      longFood: "Prévois de quoi manger si tu cours plus d'1 h 30",
      longDrink: "Emporte de l'eau ou repère un point d'eau",
      heatDrink: "Bois avant de partir et emporte de l'eau",
      rain: "Une casquette garde la pluie hors de tes yeux",
      wind: "Vent fort : prends un coupe-vent, même s'il fait doux",
    },
    forecastTitle: "Prévisions sur 7 jours",
    today: "Aujourd'hui",
    low: "min",
    high: "max",
    groups: { head: "Tête", top: "Haut", hands: "Mains", bottom: "Bas", feet: "Pieds" },
    items: {
      beanie: "Bonnet",
      neckWarmer: "Tour de cou",
      longSleeve: "T-shirt manches longues",
      extraLayers: "Couches supplémentaires",
      windbreaker: "Coupe-vent",
      gloves: "Gants",
      tights: "Collant",
      warmSocks: "Chaussettes chaudes",
      lightSocks: "Chaussettes légères",
      shortSleeve: "T-shirt manches courtes",
      shorts: "Short",
      headband: "Bandeau ou casquette",
      tankTop: "Débardeur ou brassière",
      armSleeves: "Manchons",
    },
    weather: {
      clear: "Ciel dégagé",
      mainlyClear: "Plutôt dégagé",
      partlyCloudy: "Partiellement nuageux",
      overcast: "Couvert",
      fog: "Brouillard",
      rimeFog: "Brouillard givrant",
      drizzleLight: "Bruine légère",
      drizzle: "Bruine",
      drizzleDense: "Bruine dense",
      freezingDrizzle: "Bruine verglaçante",
      rainLight: "Pluie faible",
      rain: "Pluie",
      rainHeavy: "Forte pluie",
      freezingRain: "Pluie verglaçante",
      snowLight: "Neige faible",
      snow: "Neige",
      snowHeavy: "Forte neige",
      snowGrains: "Grains de neige",
      showers: "Averses",
      showersHeavy: "Fortes averses",
      snowShowers: "Averses de neige",
      snowShowersHeavy: "Fortes averses de neige",
      thunder: "Orage",
      thunderHail: "Orage avec grêle",
      unknown: "Temps variable",
    },
    credit: "Météo : Open-Meteo.com",
    errors: {
      empty: "Tape le nom d'une ville pour commencer.",
      notFound: (city) => `On n'a pas trouvé « ${city} ». Vérifie l'orthographe ?`,
      offline: "Pas de connexion internet, on dirait. Vérifie ton Wi-Fi : la météo se recharge toute seule dès que ça revient.",
      service: "La météo ne répond pas pour le moment. Réessaie dans un instant.",
      geoDenied: "Tu n'as pas autorisé l'accès à ta position. Tu peux l'autoriser dans les réglages du navigateur, ou taper une ville.",
      geoUnavailable: "Impossible de trouver ta position pour le moment. Réessaie, ou tape une ville.",
      geoUnsupported: "Ton navigateur ne permet pas d'utiliser ta position. Tape une ville.",
    },
  },

  en: {
    tagline: "What should I wear today?",
    langLabel: "Language",
    cityLabel: "City",
    searchButton: "Go",
    coldLabel: "How you feel the cold",
    cold: "Run cold",
    notCold: "Run warm",
    sessionLabel: "Your session",
    sessions: { easy: "Easy", intense: "Intense", long: "Long", race: "Race" },
    recentLabel: "Recent cities",
    useLocation: "My location",
    useLocationHint: "Use my location",
    myLocation: "Your location",
    welcomeTitle: "Ready to run?",
    welcomeText: "To know what to wear, use your location. You can also type a city above.",
    welcomeTextNoGeo: "To know what to wear, type a city above.",
    welcomeButton: "Use my location",
    loading: "Checking the weather…",
    locating: "Finding your location…",
    feelsLike: (t) => `Feels like ${t} °C`,
    humidity: "Humidity",
    wind: "Wind",
    rain: "Rain today",
    outfitTitle: "Your running outfit",
    adjusted: (from, to, reasons) => `Feels like ${from} °C → Adjusted to ${to} °C (${reasons})`,
    reasonCold: "runs cold",
    reasonSession: { intense: "intense", long: "long run", race: "race" },
    fuelButton: "Plan your fuel with Fuel2Run",
    fuelText: "Outfit sorted… what about fuel? Fuel2Run, your partner to plan carbs and hydration all the way to the finish.",
    tipsTitle: "Tips",
    tips: {
      raceDrink: "Drink well the day before and that morning, then at the aid stations",
      raceFood: "Light, familiar meal 2–3 h before the start; nothing new on race day",
      raceLayer: "Keep an old top at the start and drop it when you set off",
      longFood: "Take something to eat if you run more than 1 h 30",
      longDrink: "Carry water or plan a water stop",
      heatDrink: "Drink before you go and carry water",
      rain: "A cap keeps the rain out of your eyes",
      wind: "Strong wind: take a windbreaker even if it's mild",
    },
    forecastTitle: "7-day forecast",
    today: "Today",
    low: "low",
    high: "high",
    groups: { head: "Head", top: "Top", hands: "Hands", bottom: "Bottom", feet: "Feet" },
    items: {
      beanie: "Beanie",
      neckWarmer: "Neck warmer",
      longSleeve: "Long-sleeve T-shirt",
      extraLayers: "Extra layers",
      windbreaker: "Windbreaker",
      gloves: "Gloves",
      tights: "Tights",
      warmSocks: "Warm socks",
      lightSocks: "Light socks",
      shortSleeve: "Short-sleeve T-shirt",
      shorts: "Shorts",
      headband: "Headband or cap",
      tankTop: "Tank top or sports bra",
      armSleeves: "Arm sleeves",
    },
    weather: {
      clear: "Clear sky",
      mainlyClear: "Mainly clear",
      partlyCloudy: "Partly cloudy",
      overcast: "Overcast",
      fog: "Fog",
      rimeFog: "Freezing fog",
      drizzleLight: "Light drizzle",
      drizzle: "Drizzle",
      drizzleDense: "Heavy drizzle",
      freezingDrizzle: "Freezing drizzle",
      rainLight: "Light rain",
      rain: "Rain",
      rainHeavy: "Heavy rain",
      freezingRain: "Freezing rain",
      snowLight: "Light snow",
      snow: "Snow",
      snowHeavy: "Heavy snow",
      snowGrains: "Snow grains",
      showers: "Showers",
      showersHeavy: "Heavy showers",
      snowShowers: "Snow showers",
      snowShowersHeavy: "Heavy snow showers",
      thunder: "Thunderstorm",
      thunderHail: "Thunderstorm with hail",
      unknown: "Changeable weather",
    },
    credit: "Weather: Open-Meteo.com",
    errors: {
      empty: "Type a city name to get started.",
      notFound: (city) => `We couldn't find "${city}". Check the spelling?`,
      offline: "Looks like you're offline. Check your Wi-Fi: the weather reloads by itself as soon as you're back.",
      service: "The weather service isn't answering right now. Try again in a moment.",
      geoDenied: "You didn't allow access to your location. You can allow it in your browser settings, or type a city.",
      geoUnavailable: "We couldn't find your location right now. Try again, or type a city.",
      geoUnsupported: "Your browser can't share your location. Type a city instead.",
    },
  },
};

/* =========================================================
   Outfit rules (see PRD "Outfit rules")
   Bands use the "feels like" temperature, adjusted by the
   runner profile, rounded to the nearest whole degree.
   Each band's max is inclusive: ≤ -1, 0 to 4, 5 to 10, 11 to 17, 18 and above.
   ========================================================= */
const OUTFIT_BANDS = [
  {
    max: -1,
    items: {
      head: ["beanie", "neckWarmer"],
      top: ["longSleeve", "extraLayers", "windbreaker"],
      hands: ["gloves"],
      bottom: ["tights"],
      feet: ["warmSocks"],
    },
  },
  { max: 4, items: { top: ["longSleeve", "windbreaker"], bottom: ["tights"], feet: ["warmSocks"] } },
  { max: 10, items: { top: ["longSleeve"], bottom: ["tights"], feet: ["lightSocks"] } },
  { max: 17, items: { top: ["shortSleeve"], bottom: ["shorts"], feet: ["lightSocks"] } },
  {
    max: Infinity,
    items: { head: ["headband"], top: ["tankTop"], bottom: ["shorts"], feet: ["lightSocks"] },
  },
];

const GROUP_ORDER = ["head", "top", "hands", "bottom", "feet"];

/* =========================================================
   Line icons (Strava-like): 24×24, drawn with the text colour.
   Weather keeps its emojis; everything else uses these.
   ========================================================= */
const ICONS = {
  // Interface
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  cold: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/><path d="M9.5 4.5 12 6.5l2.5-2M9.5 19.5l2.5-2 2.5 2"/>',
  warm: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>',
  easy: '<path d="M4 18a8 8 0 1 1 16 0"/><path d="M12 18 8.5 13"/><path d="M4 18h16"/>',
  intense: '<path d="M12 21.5c3.9 0 7-2.8 7-6.8 0-4.2-3.1-6.6-4.3-10.2-1.4 1.8-1.9 3.4-1.9 5-1-.9-2-2.4-2-4.5C8.3 7.5 5 10.6 5 14.7c0 4 3.1 6.8 7 6.8z"/>',
  long: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8.5a3.5 3.5 0 0 0 0-7h-9a3.5 3.5 0 0 1 0-7H16"/>',
  race: '<circle cx="12" cy="15" r="6"/><path d="M8.6 10.1 6 3h4l2 5 2-5h4l-2.6 7.1"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.3 1.1 2.2h5c0-.9.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/>',
  drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
  wind: '<path d="M3 8h10a3 3 0 1 0-3-3M3 12h15a3 3 0 1 1-3 3M3 16h7"/>',
  umbrella: '<path d="M3 12a9 9 0 0 1 18 0z"/><path d="M12 12v6.5a2 2 0 0 0 4 0"/>',
  meal: '<path d="M6 3v7a2 2 0 0 0 4 0V3M8 10v11M17 21V3c-2 1.5-3 4-3 7v3h3"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  external: '<path d="M7 17 17 7M9 7h8v8"/>',
  snack: '<path d="M12 7.5C10 6 5 6 5 11.5c0 4 3 9 5 9 1 0 1.3-.5 2-.5s1 .5 2 .5c2 0 5-5 5-9 0-5.5-5-5.5-7-4z"/><path d="M12 7.5c0-2 1-3.5 3-4.5"/>',
  // Clothing (F12)
  beanie: '<path d="M5 16a7 7 0 0 1 14 0"/><rect x="4" y="16" width="16" height="4" rx="1"/><circle cx="12" cy="6.5" r="1.5"/>',
  neckWarmer: '<ellipse cx="12" cy="6" rx="6" ry="2"/><path d="M6 6v11c0 1.1 2.7 2 6 2s6-.9 6-2V6"/><path d="M6 11.5c0 1.1 2.7 2 6 2s6-.9 6-2"/>',
  longSleeve: '<path d="M9 3 4.5 5 2 18h3l2-8v11h10V10l2 8h3L19.5 5 15 3a3 3 0 0 1-6 0z"/>',
  shortSleeve: '<path d="M9 3 3 6l2 4.5 2-1V21h10V9.5l2 1L21 6l-6-3a3 3 0 0 1-6 0z"/>',
  tankTop: '<path d="M8 3v1.5a4 4 0 0 0 8 0V3h2v4c0 2 2 3 2 6v8H4v-8c0-3 2-4 2-6V3z"/>',
  extraLayers: '<path d="M12 3 3 8l9 5 9-5z"/><path d="m3 12.5 9 5 9-5M3 17l9 5 9-5"/>',
  windbreaker: '<path d="M9 3 4.5 5 2 18h3l2-7v10h10V11l2 7h3L19.5 5 15 3l-3 3z"/><path d="M12 6v15"/>',
  gloves: '<path d="M8 21v-4l-2.2-5.3a1.6 1.6 0 0 1 2.8-1.4L10 12V6a3 3 0 0 1 6 0v8c0 1.5-.4 2.5-1 3v4z"/><path d="M8 17h7"/>',
  tights: '<path d="M6 3h12l-1 18h-4l-1-11-1 11H7z"/><path d="M6.2 6h11.6"/>',
  shorts: '<path d="M5 4h14l1 12h-6.5L12 10l-1.5 6H4z"/><path d="M5 7h14"/>',
  socks: '<path d="M9 3h6v9l3.6 3.6a2.6 2.6 0 0 1-3.7 3.7L9 13.5z"/><path d="M9 6.5h6"/>',
  cap: '<path d="M3 15a8 8 0 0 1 16 0z"/><path d="M19 15h3M11 7V6"/>',
  armSleeves: '<path d="M7 3h6l2.5 18h-6z"/><path d="M7.5 7h6M9 17h6"/>',
};

// F12: one icon in front of each piece of clothing (same in both languages)
const ITEM_ICON = {
  beanie: "beanie",
  neckWarmer: "neckWarmer",
  longSleeve: "longSleeve",
  extraLayers: "extraLayers",
  windbreaker: "windbreaker",
  gloves: "gloves",
  tights: "tights",
  warmSocks: "socks",
  lightSocks: "socks",
  shortSleeve: "shortSleeve",
  shorts: "shorts",
  headband: "cap",
  tankTop: "tankTop",
  armSleeves: "armSleeves",
};

const TIP_ICON = {
  raceDrink: "drop",
  raceFood: "meal",
  raceLayer: "longSleeve",
  longFood: "snack",
  longDrink: "drop",
  heatDrink: "drop",
  rain: "umbrella",
  wind: "wind",
};

const SESSION_ICON = { easy: "easy", intense: "intense", long: "long", race: "race" };

// Runner profile adjustments (°C), added together
const COLD_OFFSET = -3;
const SESSION_OFFSET = { easy: 0, intense: 4, long: 2, race: 7 };
const SESSIONS = Object.keys(SESSION_OFFSET);

// Arm sleeves: added when the FEELS-LIKE temperature (as shown, before the
// runner-profile adjustment) is below this and the top is short
const ARM_SLEEVES_BELOW = 8;

// Tips thresholds
const MAX_TIPS = 3;

/* =========================================================
   Weather codes (WMO) → text key + emoji
   ========================================================= */
const WEATHER_CODES = {
  0: ["clear", "☀️"],
  1: ["mainlyClear", "🌤️"],
  2: ["partlyCloudy", "⛅"],
  3: ["overcast", "☁️"],
  45: ["fog", "🌫️"],
  48: ["rimeFog", "🌫️"],
  51: ["drizzleLight", "🌦️"],
  53: ["drizzle", "🌦️"],
  55: ["drizzleDense", "🌦️"],
  56: ["freezingDrizzle", "🧊"],
  57: ["freezingDrizzle", "🧊"],
  61: ["rainLight", "🌧️"],
  63: ["rain", "🌧️"],
  65: ["rainHeavy", "🌧️"],
  66: ["freezingRain", "🧊"],
  67: ["freezingRain", "🧊"],
  71: ["snowLight", "🌨️"],
  73: ["snow", "❄️"],
  75: ["snowHeavy", "❄️"],
  77: ["snowGrains", "🌨️"],
  80: ["showers", "🌦️"],
  81: ["showers", "🌧️"],
  82: ["showersHeavy", "⛈️"],
  85: ["snowShowers", "🌨️"],
  86: ["snowShowersHeavy", "🌨️"],
  95: ["thunder", "⛈️"],
  96: ["thunderHail", "⛈️"],
  99: ["thunderHail", "⛈️"],
};

function describeWeather(code, isDay) {
  const [key, emoji] = WEATHER_CODES[code] || ["unknown", "🌡️"];
  const text = t().weather[key];
  // Clear sky at night: show a moon instead of a sun
  if (!isDay && (code === 0 || code === 1)) return [text, "🌙"];
  return [text, emoji];
}

/* =========================================================
   Saved settings (browser localStorage)
   ========================================================= */
const STORAGE = {
  lang: "dress2run.lang",
  recent: "dress2run.recent",
  cold: "dress2run.cold",
  session: "dress2run.session",
  oldIntense: "dress2run.intense", // before the 4 session types
};
const MAX_RECENT = 5;

function load(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage unavailable: the app still works, it just won't remember
  }
}

function loadRecent() {
  const saved = load(STORAGE.recent, []);
  if (!Array.isArray(saved)) return [];
  // Keep only well-formed entries
  return saved
    .filter((p) => p && typeof p.name === "string" &&
      typeof p.latitude === "number" && typeof p.longitude === "number")
    .slice(0, MAX_RECENT);
}

function loadSession() {
  const saved = load(STORAGE.session, null);
  if (SESSIONS.includes(saved)) return saved;
  // Someone who had "Intense" on before keeps it
  return load(STORAGE.oldIntense, false) === true ? "intense" : "easy";
}

/* =========================================================
   App state
   ========================================================= */
// First-open defaults: French, "Pas frileux", "Facile", no city (welcome card)

const state = {
  lang: load(STORAGE.lang, "fr") === "en" ? "en" : "fr",
  cold: load(STORAGE.cold, false) === true,
  session: loadSession(),
  recent: loadRecent(),
  place: null,
  weather: null,
  message: null, // { kind, detail }
};

const t = () => TEXT[state.lang];

/* =========================================================
   Open-Meteo API (free, no key)
   ========================================================= */
const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";
const FORECAST_URL = "https://api.open-meteo.com/v1/forecast";
const TIMEOUT_MS = 10000;

class FriendlyError extends Error {
  constructor(kind, detail) {
    super(kind);
    this.kind = kind;
    this.detail = detail;
  }
}

async function getJson(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);
  let response;
  try {
    response = await fetch(url, { signal: controller.signal });
  } catch {
    // The request never got an answer: no internet (even with Wi-Fi "on"),
    // DNS failure, or a connection so slow it timed out.
    throw new FriendlyError("offline");
  } finally {
    clearTimeout(timer);
  }
  if (!response.ok) throw new FriendlyError("service");
  try {
    return await response.json();
  } catch {
    throw new FriendlyError("service");
  }
}

async function findCity(name) {
  const params = new URLSearchParams({ name, count: "1", language: state.lang, format: "json" });
  const data = await getJson(`${GEO_URL}?${params}`);
  const r = data && Array.isArray(data.results) ? data.results[0] : null;
  if (!r || typeof r.latitude !== "number" || typeof r.longitude !== "number") {
    throw new FriendlyError("notFound", name);
  }
  return {
    name: r.name,
    admin1: r.admin1 || "",
    country: r.country || "",
    latitude: r.latitude,
    longitude: r.longitude,
  };
}

async function getWeather(place) {
  const params = new URLSearchParams({
    latitude: place.latitude,
    longitude: place.longitude,
    current: "temperature_2m,apparent_temperature,relative_humidity_2m,wind_speed_10m,weather_code,is_day",
    daily: "weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max",
    timezone: "auto",
    forecast_days: "7",
  });
  const data = await getJson(`${FORECAST_URL}?${params}`);
  if (!isCompleteWeather(data)) throw new FriendlyError("service");
  return data;
}

// Check every value the display needs, so a partial answer can't break the page
function isCompleteWeather(data) {
  const c = data && data.current;
  const d = data && data.daily;
  if (!c || !d) return false;
  const numbers = [c.temperature_2m, c.apparent_temperature, c.relative_humidity_2m, c.wind_speed_10m];
  if (!numbers.every((n) => typeof n === "number")) return false;
  const days = ["time", "weather_code", "temperature_2m_max", "temperature_2m_min"];
  return days.every((key) => Array.isArray(d[key]) && d[key].length > 0);
}

/* =========================================================
   Outfit logic
   ========================================================= */
function profileOffset() {
  return (state.cold ? COLD_OFFSET : 0) + SESSION_OFFSET[state.session];
}

function pickBandIndex(feelsLike) {
  const rounded = Math.round(feelsLike);
  return OUTFIT_BANDS.findIndex((band) => rounded <= band.max);
}

/* =========================================================
   Display helpers
   ========================================================= */
const $ = (id) => document.getElementById(id);

function round(n) {
  return Math.round(n) + 0; // "+ 0" avoids showing "-0"
}

function make(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

// A line icon, hidden from screen readers (they read the text next to it)
function icon(name, className = "icon") {
  const span = make("span", className);
  span.setAttribute("aria-hidden", "true");
  span.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[name] || ""}</svg>`;
  return span;
}

// Icon + text inside an element (buttons, titles)
function setLabel(node, iconName, text) {
  node.replaceChildren(icon(iconName), make("span", "", text));
}

function placeName(place) {
  if (place.isMyLocation) return t().myLocation;
  return [place.name, place.admin1, place.country]
    .filter((part, i, all) => part && all.indexOf(part) === i)
    .join(", ");
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/* =========================================================
   Rendering
   ========================================================= */
function renderStaticText() {
  const tx = t();
  document.documentElement.lang = state.lang;
  $("lang-group").setAttribute("aria-label", tx.langLabel);
  $("city-label").textContent = tx.cityLabel;
  $("city-input").placeholder = tx.tagline; // the tagline lives in the search field
  $("search-button").textContent = tx.searchButton;
  $("cold-label").textContent = tx.coldLabel;
  setLabel($("btn-cold"), "cold", tx.cold);
  setLabel($("btn-not-cold"), "warm", tx.notCold);
  $("session-label").textContent = tx.sessionLabel;
  for (const session of SESSIONS) setLabel($(`btn-${session}`), SESSION_ICON[session], tx.sessions[session]);
  setLabel($("tips-title"), "bulb", tx.tipsTitle);
  // Fuel2Run link: bolt, name, and an arrow saying it opens another site
  setLabel($("fuel-link"), "bolt", tx.fuelButton);
  $("fuel-link").append(icon("external"));
  $("fuel-text").textContent = tx.fuelText;
  $("recent-label").textContent = tx.recentLabel;
  const canLocate = "geolocation" in navigator;
  $("welcome-title").textContent = tx.welcomeTitle;
  $("welcome-text").textContent = canLocate ? tx.welcomeText : tx.welcomeTextNoGeo;
  setLabel($("welcome-location"), "pin", tx.welcomeButton);
  $("welcome-location").hidden = !canLocate;
  setLabel($("btn-location"), "pin", tx.useLocation);
  $("btn-location").title = tx.useLocationHint;
  $("label-humidity").textContent = tx.humidity;
  $("label-wind").textContent = tx.wind;
  $("label-rain").textContent = tx.rain;
  $("stat-humidity").title = tx.humidity;
  $("stat-wind").title = tx.wind;
  $("stat-rain").title = tx.rain;
  $("outfit-title").textContent = tx.outfitTitle;
  $("forecast-title").textContent = tx.forecastTitle;
  $("credit").textContent = tx.credit;
}

function renderToggles() {
  for (const button of document.querySelectorAll("[data-lang]")) {
    button.setAttribute("aria-pressed", String(button.dataset.lang === state.lang));
  }
  for (const button of document.querySelectorAll("[data-setting]")) {
    const current = state[button.dataset.setting];
    button.setAttribute("aria-pressed", String(String(current) === button.dataset.value));
  }
}

function renderRecent() {
  const list = $("recent-list");
  list.replaceChildren();
  state.recent.forEach((place, index) => {
    const chip = make("button", "chip", place.name);
    chip.type = "button";
    chip.title = placeName(place);
    chip.dataset.index = String(index);
    list.appendChild(chip);
  });
  $("recent-icon").hidden = state.recent.length === 0;
  $("recent").hidden = state.recent.length === 0 && $("btn-location").hidden;
}

function renderMessage() {
  const box = $("message");
  const msg = state.message;
  if (!msg) {
    box.hidden = true;
    return;
  }
  const tx = t();
  let text;
  const isProgress = msg.kind === "loading" || msg.kind === "locating";
  if (isProgress) {
    text = tx[msg.kind];
  } else {
    const entry = tx.errors[msg.kind] || tx.errors.service;
    text = typeof entry === "function" ? entry(msg.detail) : entry;
  }
  box.textContent = text;
  box.classList.toggle("error", !isProgress);
  box.hidden = false;
}

function renderWeather() {
  const tx = t();
  const c = state.weather.current;
  const [description, emoji] = describeWeather(c.weather_code, c.is_day);
  const rainList = state.weather.daily.precipitation_probability_max;
  const rain = Array.isArray(rainList) ? rainList[0] : null;

  if (state.place.isMyLocation) setLabel($("city-name"), "pin", placeName(state.place));
  else $("city-name").textContent = placeName(state.place);
  $("weather-emoji").textContent = emoji;
  $("temp").textContent = `${round(c.temperature_2m)} °C`;
  $("description").textContent = description;
  $("feels-like").textContent = tx.feelsLike(round(c.apparent_temperature));
  $("humidity").textContent = `${round(c.relative_humidity_2m)} %`;
  $("wind").textContent = `${round(c.wind_speed_10m)} km/h`;
  $("rain").textContent = rain === null || rain === undefined ? "—" : `${round(rain)} %`;
  $("weather").hidden = false;
}

// Keep the pill on one line: shrink its text a little if it's too wide,
// so switching the profile never pushes the clothing lines down.
function fitPill() {
  const pill = $("outfit-band");
  pill.style.fontSize = "";
  let size = parseFloat(getComputedStyle(pill).fontSize);
  if (!pill.clientWidth) return; // card not visible yet
  while (pill.scrollWidth > pill.clientWidth && size > 9) {
    size -= 0.5;
    pill.style.fontSize = `${size}px`;
  }
}

function renderOutfit() {
  const tx = t();
  const feels = round(state.weather.current.apparent_temperature);
  const offset = profileOffset();
  const adjusted = feels + offset;
  const outfit = buildOutfit(OUTFIT_BANDS[pickBandIndex(adjusted)], feels);

  // One green pill: the feels-like temperature, plus the adjusted one when a switch is on
  const pill = $("outfit-band");
  if (state.cold || state.session !== "easy") {
    const reasons = [];
    if (state.cold) reasons.push(tx.reasonCold);
    if (state.session !== "easy") reasons.push(tx.reasonSession[state.session]);
    pill.textContent = tx.adjusted(feels, adjusted, reasons.join(" + "));
  } else {
    pill.textContent = tx.feelsLike(feels);
  }
  const container = $("outfit-groups");
  container.replaceChildren();
  for (const key of GROUP_ORDER) {
    const items = outfit[key];
    if (!items || items.length === 0) continue; // empty groups are hidden

    const group = make("div", "group");
    const list = make("ul");
    for (const item of items) {
      const li = make("li");
      li.append(icon(ITEM_ICON[item], "icon item-icon"), make("span", "", tx.items[item]));
      list.appendChild(li);
    }
    group.append(make("h3", "", tx.groups[key]), list);
    container.appendChild(group);
  }
  $("outfit").hidden = false;
  $("fuel").hidden = false; // the Fuel2Run link comes with the outfit
  fitPill(); // must run once the card is visible, to measure it
  renderTips(outfit);
}

// The band's outfit, plus arm sleeves when it feels cold for a short top
function buildOutfit(band, feels) {
  const outfit = {};
  for (const key of GROUP_ORDER) outfit[key] = [...(band.items[key] || [])];
  const shortTop = outfit.top.includes("shortSleeve") || outfit.top.includes("tankTop");
  // "feels" is already rounded, like the "Ressenti" shown on screen
  if (shortTop && feels < ARM_SLEEVES_BELOW) outfit.top.push("armSleeves");
  return outfit;
}

// F10: up to 3 short tips, in order of priority (see PRD "Tips rules")
function pickTips(outfit) {
  const c = state.weather.current;
  const feels = round(c.apparent_temperature); // real feels-like, not adjusted
  const rainList = state.weather.daily.precipitation_probability_max;
  const rain = Array.isArray(rainList) ? rainList[0] : null;
  const s = state.session;
  const keys = [];
  if (s === "race") keys.push("raceDrink", "raceFood");
  if (s === "race" && feels < 10) keys.push("raceLayer");
  if (s === "long") keys.push("longFood");
  if (s === "long" && feels >= 15) keys.push("longDrink");
  if (s !== "race" && s !== "long" && feels >= 20) keys.push("heatDrink");
  if (typeof rain === "number" && rain >= 50) keys.push("rain");
  if (c.wind_speed_10m >= 30 && !outfit.top.includes("windbreaker")) keys.push("wind");
  return keys.slice(0, MAX_TIPS);
}

function renderTips(outfit) {
  const tx = t();
  const keys = pickTips(outfit);
  const list = $("tips-list");
  list.replaceChildren(...keys.map((key) => {
    const li = make("li");
    li.append(icon(TIP_ICON[key]), make("span", "", tx.tips[key]));
    return li;
  }));
  $("tips").hidden = keys.length === 0;
}

function renderForecast() {
  const tx = t();
  const d = state.weather.daily;
  const lows = d.temperature_2m_min.map(round);
  const highs = d.temperature_2m_max.map(round);
  const weekLow = Math.min(...lows);
  const weekHigh = Math.max(...highs);
  const span = Math.max(weekHigh - weekLow, 1);
  const dayFormat = new Intl.DateTimeFormat(state.lang, { weekday: "long" });

  const list = $("forecast-days");
  list.replaceChildren();
  d.time.forEach((isoDate, i) => {
    const [y, m, day] = isoDate.split("-").map(Number);
    const label = i === 0 ? tx.today : capitalize(dayFormat.format(new Date(y, m - 1, day)));
    const [description, emoji] = describeWeather(d.weather_code[i], true);

    const row = make("li", "day");
    row.appendChild(make("span", "day-name", label));

    const icon = make("span", "day-emoji", emoji);
    icon.title = description;
    icon.setAttribute("aria-label", description);
    row.appendChild(icon);

    const low = make("span", "day-low", `${lows[i]}°`);
    low.setAttribute("aria-label", `${tx.low} ${lows[i]} °C`);
    row.appendChild(low);

    // Bar showing the day's range within the week's range
    const track = make("span", "day-bar");
    track.setAttribute("aria-hidden", "true");
    const fill = make("span", "day-bar-fill");
    fill.style.left = `${((lows[i] - weekLow) / span) * 100}%`;
    fill.style.width = `${Math.max(((highs[i] - lows[i]) / span) * 100, 4)}%`;
    track.appendChild(fill);
    row.appendChild(track);

    const high = make("span", "day-high", `${highs[i]}°`);
    high.setAttribute("aria-label", `${tx.high} ${highs[i]} °C`);
    row.appendChild(high);

    list.appendChild(row);
  });
  $("forecast").hidden = false;
}

function renderResults() {
  // Welcome card: only when no city is shown and nothing is loading
  const busy = state.message && (state.message.kind === "loading" || state.message.kind === "locating");
  $("welcome").hidden = Boolean(state.weather) || Boolean(busy);

  if (!state.weather) {
    $("weather").hidden = true;
    $("outfit").hidden = true;
    $("fuel").hidden = true;
    $("tips").hidden = true;
    $("forecast").hidden = true;
    return;
  }
  renderWeather();
  renderOutfit();
  renderForecast();
}

function renderAll() {
  renderStaticText();
  renderToggles();
  renderRecent();
  renderMessage();
  renderResults();
}

/* =========================================================
   Recent cities
   ========================================================= */
function addRecent(place) {
  const sameAs = (p) =>
    p.latitude.toFixed(2) === place.latitude.toFixed(2) &&
    p.longitude.toFixed(2) === place.longitude.toFixed(2);
  state.recent = [place, ...state.recent.filter((p) => !sameAs(p))].slice(0, MAX_RECENT);
  save(STORAGE.recent, state.recent);
  renderRecent();
}

/* =========================================================
   Search flow
   ========================================================= */
let latestSearch = 0; // ignore answers from older searches

function setMessage(kind, detail) {
  state.message = kind ? { kind, detail } : null;
  renderMessage();
  renderResults(); // the welcome card depends on the message (hidden while loading)
}

let retryLastSearch = null; // used to reload by itself when internet comes back

async function showPlace(placePromise, searchId) {
  try {
    const place = await placePromise;
    const weather = await getWeather(place);
    if (searchId !== latestSearch) return;

    state.place = place;
    state.weather = weather;
    setMessage(null);
    if (!place.isMyLocation) addRecent(place); // my position is never saved
    renderResults();
  } catch (error) {
    if (searchId !== latestSearch) return;
    state.place = null;
    state.weather = null;
    renderResults();
    const kind = error instanceof FriendlyError ? error.kind : "service";
    setMessage(kind, error.detail);
  }
}

function searchByName(rawName) {
  const name = rawName.trim();
  if (!name) {
    latestSearch++;
    state.weather = null;
    renderResults();
    setMessage("empty");
    return;
  }
  const searchId = ++latestSearch;
  retryLastSearch = () => searchByName(name);
  setMessage("loading");
  showPlace(findCity(name), searchId);
}

function searchRecent(place) {
  $("city-input").value = place.name;
  retryLastSearch = () => searchRecent(place);
  const searchId = ++latestSearch;
  setMessage("loading");
  showPlace(Promise.resolve(place), searchId);
}

// F9: weather where I am, using the browser's location permission
const GEO_ERRORS = { 1: "geoDenied", 2: "geoUnavailable", 3: "geoUnavailable" };

function searchMyLocation() {
  if (!("geolocation" in navigator)) {
    setMessage("geoUnsupported");
    return;
  }
  const searchId = ++latestSearch;
  retryLastSearch = searchMyLocation;
  setMessage("locating");

  navigator.geolocation.getCurrentPosition(
    (position) => {
      if (searchId !== latestSearch) return;
      $("city-input").value = "";
      setMessage("loading");
      showPlace(Promise.resolve({
        isMyLocation: true,
        name: "",
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      }), searchId);
    },
    (error) => {
      if (searchId !== latestSearch) return;
      // Keep the current results on screen, just explain what happened
      setMessage(GEO_ERRORS[error.code] || "geoUnavailable");
    },
    { timeout: 15000, maximumAge: 5 * 60 * 1000 }
  );
}

/* =========================================================
   Start
   ========================================================= */
function init() {
  $("search-form").addEventListener("submit", (event) => {
    event.preventDefault();
    searchByName($("city-input").value);
  });

  // F7: language switch
  $("lang-group").addEventListener("click", (event) => {
    const button = event.target.closest("[data-lang]");
    if (!button || button.dataset.lang === state.lang) return;
    state.lang = button.dataset.lang;
    save(STORAGE.lang, state.lang);
    renderAll();
  });

  // F8: runner profile switches (outfit updates instantly)
  for (const button of document.querySelectorAll("[data-setting]")) {
    button.addEventListener("click", () => {
      const setting = button.dataset.setting;
      const value = button.dataset.value;
      // "cold" is true/false; "session" is easy / intense / long / race
      state[setting] = setting === "cold" ? value === "true" : value;
      save(STORAGE[setting], state[setting]);
      renderToggles();
      if (state.weather) renderOutfit();
    });
  }

  // F9: use my location (hidden if the browser can't do it)
  $("btn-location").hidden = !("geolocation" in navigator);
  $("btn-location").addEventListener("click", searchMyLocation);
  $("welcome-location").addEventListener("click", searchMyLocation);

  // F6: recent cities
  $("recent-list").addEventListener("click", (event) => {
    const chip = event.target.closest("[data-index]");
    if (chip) searchRecent(state.recent[Number(chip.dataset.index)]);
  });

  // Internet is back: retry the search that failed because we were offline
  window.addEventListener("online", () => {
    if (state.message && state.message.kind === "offline" && retryLastSearch) retryLastSearch();
  });

  // Re-fit the outfit pill when the window size changes
  window.addEventListener("resize", () => {
    if (state.weather) fitPill();
  });

  // Safety net: any unexpected error shows a friendly message
  // instead of leaving the page stuck
  const showFriendlyFailure = (event) => {
    console.error(event.error || event.reason || event);
    state.message = { kind: "service" };
    try { renderMessage(); } catch { /* nothing more we can do */ }
  };
  window.addEventListener("error", showFriendlyFailure);
  window.addEventListener("unhandledrejection", showFriendlyFailure);

  // Fixed icons written in the page (stats, recent cities)
  for (const node of document.querySelectorAll("[data-icon]")) {
    node.replaceWith(icon(node.dataset.icon, node.className));
  }

  renderAll();

  // Reopen on the last city searched; the first time, the welcome card
  // suggests "use my location" (the app never asks for it by itself)
  const lastPlace = state.recent[0];
  if (lastPlace) searchRecent(lastPlace);
}

init();
