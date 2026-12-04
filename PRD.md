# PRD: Dress2Run

*Tagline: "Quelle tenue aujourd'hui ?" / "What should I wear today?"*

## Problem
Before a run, I check the weather, then guess what to wear. I often get it wrong: too hot in a jacket, or cold in a T-shirt. I want one place that turns today's weather into a clear running outfit.

## Who it's for
Runners of any level, French or English speaking, who run outdoors and want a quick answer before heading out.

## What it does (one sentence)
You type a city (or use your location) and the app shows today's weather and tells you exactly what to wear, head to toe, for your run.

## Features

**Version 1: the smallest useful app**
- **F1 City search:** type a city name and press Enter or a button.
- **F2 Current weather:** temperature, "feels like", a short description with an emoji (☀️ 🌧️ ❄️ …), humidity, wind speed (km/h) and today's chance of rain (%).
- **F3 Running outfit advice:** a full outfit, head to toe, chosen with the **Outfit rules** below.
- **F4 Friendly errors:** clear, kind messages for an unknown city, an empty search, or no internet (e.g. "We couldn't find that city. Check the spelling?").

**Version 2: more comfort**
- **F5 7-day forecast:** each day's name, an emoji, its low and high.
- **F6 Recent cities:** the last 5 cities searched, saved in the browser and clickable to search again.
- **F7 Language switch:** an EN / FR toggle that changes all text, including outfit advice. The choice is remembered.
- **F8 Runner profile:** under the city search, Doesn't feel the cold (sun icon) ↔ Feels the cold (snowflake icon), and a session type with 4 options: Easy (gauge) · Intense (flame) · Long run (route) · Race (medal) ("Compét" in French; not "Course", which already means running). They adjust the outfit (see Outfit rules), update it instantly without a new search, and are remembered.
- **F9 Use my location:** a "Use my location" button (first item of the recent-cities row, right under the search bar and above the switches) shows the weather and outfit where I am, using the browser's location permission. It only asks when I press it. When no city is shown (first visit), a welcome card suggests it with a big button. The place is shown as "Your location", with a pin icon (the button has one too). Friendly messages if I refuse the permission, if my position can't be found, or if the browser doesn't support it; the current results stay on screen in those cases.

- **F10 Tips (built early, was "Weather extras" in Version 3):** a small "Tips" card (light-bulb icon) under the outfit, with at most 3 short, general tips, each with a line icon, shown only when relevant (see Tips rules). For a race, a hydration tip and a nutrition tip are always shown. Never quantities or medical advice.

**Version 3: smarter advice**
- **F11 Outfit for each forecast day:** tap a day in the 7-day forecast to see that day's outfit.
- **F12 Clothing icons (built early):** a green line icon (Strava style, drawn in the app, no image files) to the left of each piece of clothing, one per item, in a fixed-size column so the names line up; hidden from screen readers. Each piece has its own drawing: beanie, neck warmer (tube), long-sleeve T-shirt, short-sleeve T-shirt, tank top, extra layers (stacked layers), windbreaker (zipped jacket), gloves (mitten), tights, shorts, socks (warm and light), cap (headband or cap), arm sleeves.

## Outfit rules
Based on the guide *Tenues running selon la météo – supertrainers.jpg*, with our own temperature bands.

- **Which temperature:** the "feels like" temperature (not the real one), because wind and humidity change how cold or warm a run feels.
- **Runner profile adjustment (Version 2):** before choosing the band, adjust "feels like" with the F8 switches. The two adjustments add up.

  | Switch | Adjustment | Why |
  |---|---|---|
  | Doesn't feel the cold *(default)* | 0 °C | The guide is the reference |
  | Feels the cold | −3 °C | Dress as if it were colder |
  | Easy *(default)* | 0 °C | Steady, relaxed run |
  | Intense | +4 °C | Intervals or tempo runs make the body warmer |
  | Long run | +2 °C | Moderate but long effort |
  | Race | +7 °C | Running fast; dress lighter on race day |

  Example: feels like 5 °C + feels the cold + easy → 2 °C → windbreaker, tights, warm socks.
  When a switch is on, the green pill shows the feels-like and adjusted temperatures, on one line: e.g. "Feels like 5 °C → Adjusted to 2 °C (runs cold)" / « Ressenti 5 °C → Ajusté à 2 °C (frileux) », or "(frileux + compét)" with both.
- **Arm sleeves:** when the **feels-like** temperature (as shown on screen, before the runner-profile adjustment) is below 8 °C and the outfit's top is a short-sleeve T-shirt or a tank top (in practice, mostly for a race), add Arm sleeves to the top.
- **Rounding:** round the (adjusted) "feels like" to the nearest whole degree (e.g. 4.4 °C → 4 °C, 4.6 °C → 5 °C), so every value falls in exactly one band.
- **Bands:**

  | Feels like | Head | Top | Hands | Bottom | Feet |
  |---|---|---|---|---|---|
  | -1 °C and below | Beanie, neck warmer | Long-sleeve T-shirt + extra layers, windbreaker | Gloves | Tights | Warm socks |
  | 0 to 4 °C | – | Long-sleeve T-shirt, windbreaker | – | Tights | Warm socks |
  | 5 to 10 °C | – | Long-sleeve T-shirt | – | Tights | Light socks |
  | 11 to 17 °C | – | Short-sleeve T-shirt | – | Shorts | Light socks |
  | 18 °C and above | Headband or cap | Tank top or sports bra | – | Shorts | Light socks |

- **Always complete:** every outfit names a top, a bottom and socks. Empty groups (–) are hidden.
- **Format:** groups stacked from head to toe, one under the other, always in this order: Head (top), Top, Hands, Bottom, Feet (bottom), with one item per line, each with its icon on the left (F12), groups split by thin lines. A single green pill with white text sits on the right of the outfit title: the feels-like temperature (e.g. "Feels like 5 °C" / « Ressenti 5 °C »), or the feels-like and adjusted temperatures when a switch is on. The temperature bands are never shown to the user; they only choose the outfit. It always stays on one line, so turning a switch on or off never moves the clothing lines.
- **Same rules in both languages:** only the words change between English and French.

## Tips rules (F10)
In this order of priority, at most 3 shown. "Feels like" here is the real feels-like, not the adjusted one.

| When | Icon | Tip |
|---|---|---|
| Race (always) | drop | Drink well the day before and that morning, then at the aid stations |
| Race (always) | fork and knife | Light, familiar meal 2–3 h before the start; nothing new on race day |
| Race and feels like below 10 °C | T-shirt | Keep an old top at the start and drop it when you set off |
| Long run (always) | apple | Take something to eat if you run more than 1 h 30 |
| Long run and feels like 15 °C or more | drop | Carry water or plan a water stop |
| Not a race, feels like 20 °C or more | drop | Drink before you go and carry water |
| Rain probability 50 % or more | umbrella | A cap keeps the rain out of your eyes |
| Wind 30 km/h or more and no windbreaker in the outfit | wind | Strong wind: take a windbreaker even if it's mild |

The card is hidden when no tip applies (e.g. an easy run at 8 °C without rain or wind).

## Opening the app (Version 2)
- **First time:** French, "Doesn't feel the cold", "Easy", and **no city**. A welcome card, where the weather would be, suggests using **"Use my location"** (big green button) or typing a city. The app never asks for the location by itself.
- **Next times:** the app reopens with the last language, the last two switch values and the **last city searched**, shown straight away. If I only ever used my location, the welcome card appears again.

## Data
- Weather from the free **Open-Meteo** API, no key needed:
  - Geocoding API: city name → latitude, longitude, country.
  - Forecast API: current temperature, apparent ("feels like") temperature, humidity, wind, weather code; daily min/max and rain probability.
- Weather codes are turned into a short description and an emoji by the app.
- Temperatures in **°C only**. No other units.
- Saved in the browser (localStorage): recent cities, chosen language and the two runner profile switches. Nothing else, no accounts.
- **My location (F9):** the browser gives the app my latitude and longitude only after I press the button and allow it. They are sent only to Open-Meteo to get the weather, and are **never saved**: "Your location" doesn't go into recent cities, and the app reopens on the last city I searched.

## Look and feel
- Clean, sporty and friendly, **inspired by Strava**; one column, easy to read on a phone or a laptop.
- Our green as the only accent colour, on white blocks and a very light grey page. The search block (header) and the outfit block have a light green background, to stand out; the other blocks are white. Title "DRESS2RUN" in green, bold italic capitals.
- Font: **Inter** (loaded from Google Fonts; the system font is used if it can't load). Bold titles, big numbers in a light weight.
- Flat white blocks with a thin grey border and small rounded corners (no shadows); buttons and switches with small rounded corners: green filled when selected, thin grey outline otherwise. Lists are split by thin grey lines.
- **Line icons instead of emojis** (thin, one colour: green or grey) for the clothing, tips, switches, buttons and weather stats. Only the weather pictures (sun, rain, snow…) stay as emojis, because they read best in colour.
- Big temperature number, large readable outfit list.
- Outfit advice is the star of the page, shown right under the current weather.
- **No scrolling to see the outfit:** on a phone, the full outfit is visible on the first screen. The header and current weather stay compact; the 7-day forecast comes below. On a large screen: top left, language, city and the two switches; top right, today's weather; below, the outfit across the full width; at the bottom, the 7-day forecast across the full width.
- Short, warm wording, in the spirit of a running coach.

## Tech rules
- Plain **HTML, CSS and JavaScript** only: no frameworks, no build step, no installs.
- Opens by **double-clicking `index.html`** in a browser.
- A few small files (e.g. `index.html`, `style.css`, `app.js`).
- All text kept in one place so English and French are easy to manage.
- Works in a recent Chrome, Edge or Firefox.

## Out of scope
- User accounts, logins, or a server.
- Fahrenheit or other units.
- Weather maps, hourly charts, alerts or notifications.
- Advice for sports other than running, or by gender, body type or exact pace (only the session type).
- Personal nutrition or hydration plans: no quantities, no medical advice, only general tips.
- Using the device's location automatically (only when I press "Use my location").
- Showing the name of the town I'm in when using my location (Open-Meteo can't turn a position into a town name).
- Publishing to app stores.

## Done when (tests I can do by hand)
1. I double-click `index.html`, type "Paris", and see the temperature, feels like, description with emoji, humidity, wind and chance of rain, plus a 7-day forecast with each day's low and high in °C.
2. For a city where it feels like 12 °C, the advice says short-sleeve T-shirt, shorts and light socks, top and bottom both covered.
3. For a cold city (e.g. "Oslo" in winter, feels like -1 °C or below), the advice includes beanie, neck warmer, gloves, windbreaker, tights and warm socks.
4. I type "Xyzabc" and see a friendly "city not found" message; with Wi-Fi off, a search shows a friendly "no connection" message. Never a blank page or an error code.
5. I press "Use my location" and allow it: I see "Your location" with its weather and outfit. If I refuse instead, I see a friendly message and the previous city stays on screen.
6. After searching 3 cities and reloading the page, those 3 cities appear in my recent list and work when clicked.
7. I switch to FR: all labels and the outfit advice change to French, and it stays French after a reload.
8. For a city where it feels like about 5 °C, I turn on "Feels the cold": the outfit changes at once to include a windbreaker and warm socks, and the adjusted temperature (2 °C) is shown. Turning on "Intense" too brings it back to 6 °C (long-sleeve T-shirt, tights). Choosing "Race" shows a hydration tip and a nutrition tip, and when it feels like below 8 °C with a short-sleeve top, arm sleeves are added.
