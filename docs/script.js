const days = [
  {
    date: "Monday, April 20",
    title: "SoHo / Nolita, Brooklyn move, and skyline evening",
    subtitle: "A shopping-heavy start, then an easy Brooklyn waterfront sunset flow ending with dinner at Time Out Market.",
    budgetRange: "$51–$102",
    budgetItems: [
      "Attractions: $0, Brooklyn Bridge Park is free.",
      "Transit: about $6–$12.",
      "Food: about $45–$90 depending on what you get at Time Out Market."
    ],
    notes: [
      "Best used as a low-ticket, high-wandering day.",
      "Good sunset sequence: DUMBO first, then Brooklyn Bridge Park, then Time Out Market for dinner.",
      "Shopping is intentionally not counted in the totals."
    ],
    mapLink:
      "https://www.google.com/maps/dir/?api=1&origin=SoHo+Manhattan&destination=Time+Out+Market+New+York&travelmode=transit&waypoints=The+Tillary+Brooklyn%7CDUMBO+Brooklyn%7CBrooklyn+Bridge+Park",
    stops: [
      { name: "SoHo / Nolita boutique browsing", lat: 40.7236, lng: -73.9975 },
      { name: "Brooklyn check-in", lat: 40.6932, lng: -73.9833 },
      { name: "DUMBO waterfront", lat: 40.7033, lng: -73.9881 },
      { name: "Brooklyn Bridge Park", lat: 40.7003, lng: -73.9967 },
      { name: "Dinner at Time Out Market", lat: 40.7034, lng: -73.9926 }
    ]
  },
  {
    date: "Tuesday, April 21",
    title: "Bathhouse, Williamsburg boutiques, High Line, and Hudson Yards",
    subtitle: "Start from The Tillary, hit Bathhouse at 10am, then shop Williamsburg after before heading into Chelsea and Hudson Yards.",
    budgetRange: "$80–$141 without Edge, $116–$185 with Edge",
    budgetItems: [
      "Bathhouse Williamsburg day pass starts at $39.",
      "High Line and Hudson Yards browsing are free.",
      "Transit: about $6–$12.",
      "Food: about $35–$90 depending on dinner with Divya.",
      "Optional Edge adds roughly $36–$44."
    ],
    notes: [
      "The Tillary is the starting point for the day.",
      "Bathhouse is the first main stop, with a 10am target start.",
      "Boutique shopping comes after Bathhouse instead of before.",
      "Dinner with Divya is still the most location-flexible piece.",
      "The High Line works best northbound into Hudson Yards."
    ],
    mapLink:
      "https://www.google.com/maps/dir/?api=1&origin=The+Tillary+Brooklyn&destination=Hudson+Yards+NYC&travelmode=transit&waypoints=Bathhouse+Williamsburg%7CWilliamsburg+Brooklyn%7CHigh+Line+New+York%7CEdge+NYC",
    stops: [
      { name: "The Tillary", lat: 40.6952, lng: -73.9856 },
      { name: "Bathhouse Williamsburg, 10am", lat: 40.7183, lng: -73.9607 },
      { name: "Williamsburg boutiques", lat: 40.7189, lng: -73.9562 },
      { name: "High Line entry in Chelsea", lat: 40.7479, lng: -74.0049 },
      { name: "Hudson Yards", lat: 40.7539, lng: -74.0018 },
      { name: "Optional Edge", lat: 40.7530, lng: -74.0007 }
    ]
  },
  {
    date: "Wednesday, April 22",
    title: "Lower Manhattan, West Village, Union Square, and Manhatta",
    subtitle: "Start from The Tillary, then do a downtown to West Village and Union Square loop capped by the priciest dinner of the trip.",
    budgetRange: "$146–$200 without alcohol, $221–$295 with pairing",
    budgetItems: [
      "Day attractions are free unless you add a paid deck.",
      "Transit: about $6–$12.",
      "Lunch or coffee: about $20–$40.",
      "Manhatta dinner: $120 for 3-course, $148 for 4-course.",
      "Wine pairing adds $75–$95."
    ],
    notes: [
      "The Tillary is the starting point for the day.",
      "This is still the most expensive day, especially with wine pairing.",
      "Carrie’s apartment, Bleecker, and Union Square make a clean Manhattan wandering stretch.",
      "Union Square fits naturally here without adding much nonsense transit.",
      "Good to keep the afternoon slower so dinner does not feel rushed."
    ],
    mapLink:
      "https://www.google.com/maps/dir/?api=1&origin=The+Tillary+Brooklyn&destination=Manhatta+NYC&travelmode=transit&waypoints=Oculus+NYC%7C9%2F11+Memorial%7CWall+Street%7C66+Perry+Street+NYC%7CBleecker+Street+NYC%7CUnion+Square+NYC",
    stops: [
      { name: "The Tillary", lat: 40.6952, lng: -73.9856 },
      { name: "Oculus / World Trade Center", lat: 40.7116, lng: -74.0119 },
      { name: "9/11 Memorial exterior", lat: 40.7115, lng: -74.0134 },
      { name: "Wall Street / FiDi", lat: 40.7065, lng: -74.0094 },
      { name: "Carrie’s apartment, West Village", lat: 40.7352, lng: -74.0069 },
      { name: "Bleecker Street", lat: 40.7308, lng: -74.0025 },
      { name: "Union Square", lat: 40.7359, lng: -73.9911 },
      { name: "Manhatta dinner", lat: 40.7076, lng: -74.0090 }
    ]
  },
  {
    date: "Thursday, April 23",
    title: "Move to LIC, Museum Mile, MoMA, and dinner with friends in LIC",
    subtitle: "This is the move-to-Long-Island-City day, with bag drop or check-in first, then The Met, Guggenheim, MoMA, and likely dinner with friends back in LIC.",
    budgetRange: "$106–$182",
    budgetItems: [
      "The Met general admission: $30 adult, pay-what-you-wish for some local categories.",
      "Guggenheim general admission: $25 adult.",
      "MoMA general admission: about $30 adult.",
      "Transit: about $8–$14 once the move-to-LIC leg is included.",
      "Daytime food or coffee: about $15–$40.",
      "Dinner with friends in LIC: about $30–$80 if paying your own way, though it could be lower if friends are hosting."
    ],
    notes: [
      "Start by checking out from The Tillary and moving bags to Long Island City to stay with friends.",
      "Museum Mile is much easier once the move is handled early.",
      "Adding MoMA makes this a bigger art day, but it still fits geographically better than a random cross-city detour.",
      "Current likely plan is dinner with friends back in LIC after the museum run.",
      "Use the park break as a breather between the uptown museums and MoMA."
    ],
    mapLink:
      "https://www.google.com/maps/dir/?api=1&origin=The+Tillary+Brooklyn&destination=Long+Island+City+Queens&travelmode=transit&waypoints=Long+Island+City+Queens%7CThe+Metropolitan+Museum+of+Art%7CUpper+East+Side+NYC%7CGuggenheim+Museum%7CMuseum+of+Modern+Art+NYC",
    stops: [
      { name: "Check out from The Tillary", lat: 40.6952, lng: -73.9856 },
      { name: "Drop bags in Long Island City with friends", lat: 40.7457, lng: -73.9487 },
      { name: "The Met", lat: 40.7794, lng: -73.9632 },
      { name: "Upper East Side break", lat: 40.7810, lng: -73.9663 },
      { name: "Guggenheim", lat: 40.7830, lng: -73.9590 },
      { name: "MoMA", lat: 40.7614, lng: -73.9776 },
      { name: "Likely dinner with friends in LIC", lat: 40.7457, lng: -73.9487 }
    ]
  },
  {
    date: "Friday, April 24",
    title: "Flex day, Koreatown dinner, and The Lion King",
    subtitle: "Buffer day energy, with dinner and theater lined up in the same zone so the night flows cleanly.",
    budgetRange: "$163–$223",
    budgetItems: [
      "The Lion King currently starts around $126.72.",
      "Transit: about $6–$12.",
      "Food: about $30–$85 before the show.",
      "Koreatown fits naturally because it is close to the theater district."
    ],
    notes: [
      "Recommended K-town options: Cho Dang Gol, Her Name Is Han, or Jongro BBQ.",
      "This is the best buffer day if anything slips earlier in the week.",
      "Keep the afternoon flexible instead of over-planning it."
    ],
    mapLink:
      "https://www.google.com/maps/dir/?api=1&origin=Long+Island+City+Queens&destination=Minskoff+Theatre+NYC&travelmode=transit&waypoints=Bryant+Park%7CKoreatown+NYC",
    stops: [
      { name: "Long Island City base", lat: 40.7457, lng: -73.9487 },
      { name: "Midtown flex area", lat: 40.7536, lng: -73.9832 },
      { name: "Koreatown dinner", lat: 40.7478, lng: -73.9862 },
      { name: "The Lion King at Minskoff Theatre", lat: 40.7580, lng: -73.9855 }
    ]
  },
  {
    date: "Saturday, April 25",
    title: "Midtown half-day, Long Island lunch with friends, departure",
    subtitle: "Still a lighter departure day, but now with lunch plans in Long Island before heading out.",
    budgetRange: "$26–$92",
    budgetItems: [
      "Attractions: $0 unless something extra gets added.",
      "Transit: about $6–$12, potentially more if the Long Island leg is farther out.",
      "Food: about $20–$80, though lunch could be lower if friends are hosting."
    ],
    notes: [
      "Do not book a late attraction.",
      "Keep the morning tight so the Long Island lunch does not turn into a scramble.",
      "Map uses a placeholder Long Island meetup stop until the exact lunch spot is chosen.",
      "Build in baggage and airport-transfer cushion."
    ],
    mapLink:
      "https://www.google.com/maps/dir/?api=1&origin=Long+Island+City+Queens&destination=Long+Island+NY&travelmode=transit&waypoints=Midtown+NYC",
    stops: [
      { name: "Long Island City base", lat: 40.7457, lng: -73.9487 },
      { name: "Midtown quick stop", lat: 40.7607, lng: -73.9755 },
      { name: "Long Island lunch with friends (exact spot TBD)", lat: 40.7028, lng: -73.7939 }
    ]
  }
];

const summaryStats = [
  { label: "Trip budget range", value: "$552–$1,045" },
  { label: "Hotel included?", value: "No" },
  { label: "Shopping included?", value: "No" },
  { label: "Biggest splurge day", value: "Wed 4/22" }
];

const heroStatsEl = document.getElementById("hero-stats");
const daysEl = document.getElementById("days");
const dayTabsEl = document.getElementById("day-tabs");
const maps = [];

heroStatsEl.innerHTML = summaryStats
  .map(
    (stat) => `
      <div class="stat">
        <span class="stat-label">${stat.label}</span>
        <span class="stat-value">${stat.value}</span>
      </div>
    `
  )
  .join("");

days.forEach((day, index) => {
  const panelId = `day-panel-${index}`;
  const tabId = `day-tab-${index}`;
  const mapId = `map-${index}`;
  const shortLabel = day.date.split(",")[0];

  const tab = document.createElement("button");
  tab.type = "button";
  tab.id = tabId;
  tab.className = "day-tab";
  tab.setAttribute("role", "tab");
  tab.setAttribute("aria-controls", panelId);
  tab.setAttribute("aria-selected", index === 0 ? "true" : "false");
  tab.innerHTML = `
    <span class="day-tab-date">${shortLabel}</span>
    <span class="day-tab-title">${day.title}</span>
  `;
  tab.addEventListener("click", () => activateDay(index));
  dayTabsEl.appendChild(tab);

  const panel = document.createElement("section");
  panel.id = panelId;
  panel.className = `day-panel${index === 0 ? " is-active" : ""}`;
  panel.setAttribute("role", "tabpanel");
  panel.setAttribute("aria-labelledby", tabId);
  panel.hidden = index !== 0;

  panel.innerHTML = `
    <article class="day-card">
      <div class="day-header">
        <div class="day-title-wrap">
          <p class="day-date">${day.date}</p>
          <h3>${day.title}</h3>
          <p class="day-subtitle">${day.subtitle}</p>
        </div>
        <div class="day-cost">${day.budgetRange}</div>
      </div>

      <div class="day-body">
        <div class="detail-grid">
          <section class="route-list">
            <p class="muted-label">Route order</p>
            <ol>
              ${day.stops.map((stop) => `<li><strong>${stop.name}</strong></li>`).join("")}
            </ol>
            <div class="link-row">
              <a class="link-chip primary" href="${day.mapLink}" target="_blank" rel="noreferrer">Open route in Google Maps</a>
            </div>
          </section>

          <section class="budget-box">
            <p class="muted-label">Budget notes</p>
            <ul>
              ${day.budgetItems.map((item) => `<li>${item}</li>`).join("")}
            </ul>
          </section>

          <section class="notes-box">
            <p class="muted-label">Planning notes</p>
            <ul>
              ${day.notes.map((note) => `<li>${note}</li>`).join("")}
            </ul>
          </section>
        </div>

        <div>
          <div id="${mapId}" class="map" aria-label="Map for ${day.date}"></div>
        </div>
      </div>
    </article>
  `;

  daysEl.appendChild(panel);
  maps[index] = renderMap(mapId, day.stops, index);
});

function activateDay(activeIndex) {
  const tabs = dayTabsEl.querySelectorAll(".day-tab");
  const panels = daysEl.querySelectorAll(".day-panel");

  tabs.forEach((tab, index) => {
    const isActive = index === activeIndex;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
    tab.tabIndex = isActive ? 0 : -1;
  });

  panels.forEach((panel, index) => {
    const isActive = index === activeIndex;
    panel.classList.toggle("is-active", isActive);
    panel.hidden = !isActive;
  });

  requestAnimationFrame(() => {
    const map = maps[activeIndex];
    if (map) {
      map.invalidateSize();
      const bounds = map.__dayBounds;
      if (bounds) {
        map.fitBounds(bounds, { padding: [30, 30] });
      }
    }
  });
}

activateDay(0);

function renderMap(id, stops, seed) {
  const map = L.map(id, {
    scrollWheelZoom: false
  });

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(map);

  const latLngs = stops.map((stop) => [stop.lat, stop.lng]);
  const color = ["#2563eb", "#0f766e", "#9333ea", "#dc2626", "#ea580c", "#0891b2"][seed % 6];

  const polyline = L.polyline(latLngs, {
    color,
    weight: 5,
    opacity: 0.82,
    lineJoin: "round"
  }).addTo(map);

  stops.forEach((stop, idx) => {
    const marker = L.circleMarker([stop.lat, stop.lng], {
      radius: 10,
      color: "white",
      weight: 3,
      fillColor: color,
      fillOpacity: 1
    }).addTo(map);

    marker.bindPopup(`<strong>${idx + 1}. ${stop.name}</strong>`);
  });

  const bounds = polyline.getBounds();
  map.__dayBounds = bounds;
  map.fitBounds(bounds, {
    padding: [30, 30]
  });

  return map;
}
