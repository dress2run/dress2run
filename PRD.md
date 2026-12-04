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
- **F8 Runner profile:** two switches next to the city search: 🥶 Feels the cold ↔ 😎 Doesn't feel the cold, and 🚶 Easy ↔ 🔥 Intense session. They adjust the outfit (see Outfit rules), update it instantly without a new search, and are remembered.
- **F9 Use my location:** a "📍 Use my location" button (first item of the recent-cities row) shows the weather and outfit where I am, using the browser's location permission. It only asks when I press it. The place is shown as "📍 Your location". Friendly messages if I refuse the permission, if my position can't be found, or if the browser doesn't support it; the current results stay on screen in those cases.

**Version 3: smarter advice**
- **F10 Weather extras:** add tips on top of the outfit: rain likely → water-resistant jacket or cap; strong wind → windbreaker; strong sun → cap and sunscreen.
- **F11 Outfit for each forecast day:** tap a day in the 7-day forecast to see that day's outfit.
- **F12 Simple illustrations:** a small icon next to each piece of clothing.

## Outfit rules
Based on the guide *Tenues running selon la météo – supertrainers.jpg*.

- **Which temperature:** the "feels like" temperature (not the real one), because wind and humidity change how cold or warm a run feels.
- **Runner profile adjustment (Version 2):** before choosing the band, adjust "feels like" with the F8 switches. The two adjustments add up.

  | Switch | Adjustment | Why |
  |---|---|---|
  | Doesn't feel the cold *(default)* | 0 °C | The guide is the reference |
  | Feels the cold | −3 °C | Dress as if it were colder |
  | Easy session *(default)* | 0 °C | Steady, relaxed run |
  | Intense session | +4 °C | Intervals or tempo runs make the body warmer |

  Example: feels like 5 °C + feels the cold + easy → 2 °C → windbreaker, tights, warm socks.
  The app shows the adjustment above the outfit, e.g. "Feels like 5 °C → adjusted to 2 °C (feels the cold)".
- **Rounding:** round the (adjusted) "feels like" to the nearest whole degree (e.g. 3.4 °C → 3 °C, 3.6 °C → 4 °C), so every value falls in exactly one band.
- **Bands:**

  | Feels like | Head | Top | Hands | Bottom | Feet |
  |---|---|---|---|---|---|
  | -1 °C and below | Beanie, neck warmer | Long-sleeve T-shirt + extra layers, windbreaker | Gloves | Tights | Warm socks |
  | 0 to 3 °C | – | Long-sleeve T-shirt, windbreaker | – | Tights | Warm socks |
  | 4 to 9 °C | – | Long-sleeve T-shirt | – | Tights | Light socks |
  | 10 to 15 °C | – | Short-sleeve T-shirt | – | Shorts | Light socks |
  | 16 °C and above | Headband or cap | Tank top or sports bra | – | Shorts | Light socks |

- **Always complete:** every outfit names a top, a bottom and socks. Empty groups (–) are hidden.
- **Format:** groups stacked from head to toe, one under the other, always in this order: Head (top), Top, Hands, Bottom, Feet (bottom), with one item per line. The feels-like band (e.g. "Feels like 4 to 9 °C") and, when the runner profile changes it, the adjusted temperature are shown on the right of the outfit title.
- **Same rules in both languages:** only the words change between English and French.

## Opening the app (Version 2)
- **First time:** French, "Doesn't feel the cold", "Easy", and the weather and outfit for **Paris** shown straight away.
- **Next times:** the app reopens with the last language, the last two switch values and the **last city viewed**, shown straight away.

## Data
- Weather from the free **Open-Meteo** API, no key needed:
  - Geocoding API: city name → latitude, longitude, country.
  - Forecast API: current temperature, apparent ("feels like") temperature, humidity, wind, weather code; daily min/max and rain probability.
- Weather codes are turned into a short description and an emoji by the app.
- Temperatures in **°C only**. No other units.
- Saved in the browser (localStorage): recent cities, chosen language and the two runner profile switches. Nothing else, no accounts.
- **My location (F9):** the browser gives the app my latitude and longitude only after I press the button and allow it. They are sent only to Open-Meteo to get the weather, and are **never saved**: "📍 Your location" doesn't go into recent cities, and the app reopens on the last city I searched.

## Look and feel
- Clean, sporty and friendly; one column, easy to read on a phone or a laptop.
- Calm green and white colours, big temperature number, large readable outfit list.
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
- Advice for sports other than running, or by gender, body type or exact pace (only the easy / intense switch).
- Using the device's location automatically (only when I press "📍 Use my location").
- Showing the name of the town I'm in when using my location (Open-Meteo can't turn a position into a town name).
- Publishing to app stores.

## Done when (tests I can do by hand)
1. I double-click `index.html`, type "Paris", and see the temperature, feels like, description with emoji, humidity, wind and chance of rain, plus a 7-day forecast with each day's low and high in °C.
2. For a city where it feels like 12 °C, the advice says short-sleeve T-shirt, shorts and light socks, top and bottom both covered.
3. For a cold city (e.g. "Oslo" in winter, feels like -1 °C or below), the advice includes beanie, neck warmer, gloves, windbreaker, tights and warm socks.
4. I type "Xyzabc" and see a friendly "city not found" message; with Wi-Fi off, a search shows a friendly "no connection" message. Never a blank page or an error code.
5. I press "📍 Use my location" and allow it: I see "📍 Your location" with its weather and outfit. If I refuse instead, I see a friendly message and the previous city stays on screen.
6. After searching 3 cities and reloading the page, those 3 cities appear in my recent list and work when clicked.
7. I switch to FR: all labels and the outfit advice change to French, and it stays French after a reload.
8. For a city where it feels like about 5 °C, I turn on "Feels the cold": the outfit changes at once to include a windbreaker and warm socks, and the adjusted temperature (2 °C) is shown. Turning on "Intense" too brings it back to 6 °C (long-sleeve T-shirt, tights).
