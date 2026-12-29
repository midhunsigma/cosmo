/* =========================================================
   Cosmo Explorer — Application Logic
   Uses NASA_API_KEY, REDDIT_USERNAME, and CONFIG from config.js
   ========================================================= */

"use strict";

// ---------------------------------------------------------
// 1. Editorial Stories Data (Real Space Content)
// ---------------------------------------------------------
const STORIES = [
  {
    id: "milky-way-lagoon",
    title: "You're Standing Inside This - Milky Way Arch Over Desert Lagoon",
    category: "Deep Sky",
    tags: ["#MilkyWay", "#NASA"],
    excerpt:
      "When night settles over salt-rimmed desert lagoons, the dusty core of our home galaxy arcs overhead—revealing the spiral arm we live inside.",
    author: "Elena Vance",
    time: "2 hours ago",
    readTime: "4 min read",
    image: "https://images-assets.nasa.gov/image/PIA12348/PIA12348~medium.jpg",
    fallbackImage: "assets/story-milkyway.svg",
    alt: "Milky Way galactic core arching above a reflective desert lagoon at night",
    paragraphs: [
      "Looking up from a Bortle Class 1 desert basin, the Milky Way does not look like a distant object—it wraps completely across the sky because our Solar System sits roughly 26,000 light-years from the galactic center inside the Orion Spur.",
      "Light from the Sagittarius region takes more than 25 millennia to reach your eyes, passing through lanes of interstellar silicate dust and glowing hydrogen clouds where new stars are igniting tonight.",
      "Wide-field astrophotographers capture the full 180-degree galactic arch by stitching multi-panel exposures along the horizon, turning calm desert lagoons into liquid mirrors of starlight and airglow."
    ]
  },
  {
    id: "mars-hidden-ocean",
    title: "Mars Has A Hidden Ocean? New Discovery Shocks Scientists",
    category: "Planets",
    tags: ["#Mars", "#NASA"],
    excerpt:
      "Seismic waves recorded deep beneath the Martian crust point to a fractured rocky zone saturated with liquid water miles underground.",
    author: "Dr. Aris Thorne",
    time: "4 hours ago",
    readTime: "5 min read",
    image: "https://images-assets.nasa.gov/image/PIA04591/PIA04591~medium.jpg",
    fallbackImage: "assets/story-mars.svg",
    alt: "Mars surface and subsurface ocean discovery visualization",
    paragraphs: [
      "New analyses of marsquake telemetry gathered by NASA's InSight lander suggest that Mars did not lose all of its ancient surface oceans to space—much of that water may have percolated downward into the planet's mid-crust.",
      "By measuring how shear and compression seismic waves slowed down between 11.5 and 20 kilometers below the surface, geophysicists modeled porous igneous rock filled with liquid water.",
      "While drilling 15 kilometers down remains beyond current rover hardware, the findings reshape where astrobiologists look for ancient or persistent microbial habitats on the Red Planet."
    ]
  },
  {
    id: "black-hole-eating-star",
    title: "Black Hole Eating A Star - What NASA Just Saw",
    category: "Black Holes",
    tags: ["#BlackHole", "#NASA"],
    excerpt:
      "X-ray and optical observatories caught a supermassive black hole shredding a Sun-like star into a glowing ribbon of superheated plasma.",
    author: "Marcus Chen",
    time: "6 hours ago",
    readTime: "6 min read",
    image: "https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e001950/GSFC_20171208_Archive_e001950~medium.jpg",
    fallbackImage: "assets/story-blackhole.svg",
    alt: "Supermassive black hole accretion disk tearing apart a nearby star",
    paragraphs: [
      "Astronomers call it a tidal disruption event: when an unfortunate star wanders too close to a supermassive black hole, gravity pulls far harder on the star's near side than its far side, stretching it into a cosmic stream.",
      "Using coordinated observations from NASA's Chandra X-ray Observatory, Swift, and Hubble, researchers tracked high-energy flares echoing outward as debris slammed back into the newly formed accretion disk.",
      "These rare cosmic meals allow astrophysicists to measure how rapidly dormant galactic cores spin and how efficiently black holes launch relativistic jets across intergalactic space."
    ]
  },
  {
    id: "jupiter-new-map",
    title: "Jupiter's New Map Reveals Storms Bigger Than Earth",
    category: "Planets",
    tags: ["#NASA"],
    excerpt:
      "High-resolution microwave and visible-light passes over Jupiter uncover deep ammonia plumes and swirling polar cyclones larger than continents.",
    author: "Nadia Kowalski",
    time: "9 hours ago",
    readTime: "4 min read",
    image: "https://images-assets.nasa.gov/image/PIA22946/PIA22946~medium.jpg",
    fallbackImage: "assets/story-jupiter.svg",
    alt: "Jupiter swirling cloud bands and giant anticyclonic storms",
    paragraphs: [
      "Data combined from NASA's Juno orbiter and the Hubble Space Telescope has produced one of the sharpest multi-layer weather maps ever assembled for the Solar System's largest planet.",
      "While the Great Red Spot continues to evolve in width and vertical height, polar passes revealed geometric clusters of Earth-sized vortices locked in stable dance around Jupiter's north and south poles.",
      "Understanding how heat escapes from Jupiter's deep metallic hydrogen interior helps planetary scientists model giant exoplanets orbiting distant stars."
    ]
  },
  {
    id: "webb-water-exoplanet",
    title: "James Webb Finds Water On Alien Planet",
    category: "Deep Sky",
    tags: ["#JamesWebb", "#NASA"],
    excerpt:
      "Infrared transmission spectra from JWST detected unmistakable water vapor signatures filtering through a distant exoplanet's hazy atmosphere.",
    author: "Dr. Priya Nair",
    time: "12 hours ago",
    readTime: "5 min read",
    image: "https://images-assets.nasa.gov/image/GSFC_20171208_Archive_e000136/GSFC_20171208_Archive_e000136~medium.jpg",
    fallbackImage: "assets/story-jwst.svg",
    alt: "Exoplanet atmosphere illuminated by its host star as studied by James Webb",
    paragraphs: [
      "As a distant world passed in front of its host star, starlight filtered through the planet's upper atmosphere and carried chemical fingerprints straight to the James Webb Space Telescope's NIRSpec instrument.",
      "In the resulting transmission spectrum, distinct dips matched the vibrational absorption wavelengths of H2O molecules alongside traces of clouds and haze.",
      "Each new atmospheric spectrum brings astronomers closer to separating steamy sub-Neptunes from genuinely temperate rocky worlds capable of hosting liquid surface oceans."
    ]
  },
  {
    id: "moon-drifting-away",
    title: "The Moon Is Slowly Drifting Away From Earth",
    category: "Earth & Moon",
    tags: ["#NASA"],
    excerpt:
      "Apollo-era lunar retroreflectors confirm our Moon recedes by 3.8 centimeters every year as ocean tides transfer Earth's rotational energy.",
    author: "Liam O'Connor",
    time: "1 day ago",
    readTime: "3 min read",
    image: "https://images-assets.nasa.gov/image/PIA00405/PIA00405~medium.jpg",
    fallbackImage: "assets/story-moon.svg",
    alt: "Earth and Moon separated across deep space showing orbital recession",
    paragraphs: [
      "Every year, lasers fired from Earth bounce off mirror arrays left on the Moon by Apollo astronauts and return in just over 2.5 seconds—revealing that the Moon moves roughly 3.8 centimeters farther away annually.",
      "This quiet migration is driven by tidal friction: Earth spins faster than the Moon orbits, pulling our tidal ocean bulges slightly ahead of the Moon and giving it a gentle gravitational tug forward into a wider orbit.",
      "As a result, Earth's days are lengthening by about 1.7 milliseconds per century, and millions of years from now total solar eclipses will become ring-shaped annular events."
    ]
  }
];

// ---------------------------------------------------------
// 2. Fallback NASA APOD Data (Used if API fails or offline)
// ---------------------------------------------------------
const FALLBACK_APOD = {
  date: new Date().toISOString().slice(0, 10),
  title: "Carina Cosmic Cliffs & Star-Forming Pillars",
  explanation:
    "Glowing ridges of cosmic dust and ionized gas stretch across a stellar nursery thousands of light-years from Earth. Fierce ultraviolet radiation and stellar winds from newborn massive stars sculpt towering pillars of molecular hydrogen while triggering new generations of protostars deep inside the nebula.",
  url: "assets/apod-fallback.svg",
  hdurl: "assets/apod-fallback.svg",
  media_type: "image",
  copyright: "NASA / Cosmo Explorer Archive",
  isFallback: true
};

const FALLBACK_PREVIOUS_DAYS = [
  {
    date: getOffsetDateStr(-1),
    title: "Andromeda Core Dust Lanes in Infrared",
    explanation:
      "Twin spiral arms wind tightly around the bright stellar core of Messier 31, our nearest large spiral neighbor 2.5 million light-years away.",
    url: "assets/apod-day1.svg",
    hdurl: "assets/apod-day1.svg",
    media_type: "image",
    copyright: "Cosmo Explorer Archive"
  },
  {
    date: getOffsetDateStr(-2),
    title: "Pillars of Starlight in Eagle Nebula",
    explanation:
      "Dense trunks of interstellar gas and dust stand silhouetted against brilliant ultraviolet starlight inside M16.",
    url: "assets/apod-day2.svg",
    hdurl: "assets/apod-day2.svg",
    media_type: "image",
    copyright: "Cosmo Explorer Archive"
  },
  {
    date: getOffsetDateStr(-3),
    title: "Saturn's Shadow Across the Icy Rings",
    explanation:
      "Sunlight rakes across Saturn's golden cloud tops, casting a crisp dark arc across the shimmering A, B, and C ring systems.",
    url: "assets/apod-day3.svg",
    hdurl: "assets/apod-day3.svg",
    media_type: "image",
    copyright: "Cosmo Explorer Archive"
  }
];

// ---------------------------------------------------------
// 3. Fallback Reddit Community Posts
// ---------------------------------------------------------
const FALLBACK_SUBREDDIT = CONFIG.REDDIT_SUBREDDIT || "cosmoexplorers";
const FALLBACK_SUBREDDIT_URL = CONFIG.REDDIT_COMMUNITY_URL || "https://share.google/KHn0beW6zfC7a3xlj";

const DUMMY_REDDIT_POSTS = [
  {
    id: "r1",
    subreddit: `r/${FALLBACK_SUBREDDIT}`,
    title: "Captured the Orion Nebula (M42) from my backyard with a 4-hour integration—still amazed by the core detail!",
    ups: 4820,
    num_comments: 312,
    thumbnail: "assets/apod-fallback.svg",
    permalink: FALLBACK_SUBREDDIT_URL
  },
  {
    id: "r2",
    subreddit: `r/${FALLBACK_SUBREDDIT}`,
    title: "JWST's latest deep-field spectrum confirms water vapor & methane bands on a temperate sub-Neptune",
    ups: 3690,
    num_comments: 248,
    thumbnail: "assets/story-jwst.svg",
    permalink: FALLBACK_SUBREDDIT_URL
  },
  {
    id: "r3",
    subreddit: `r/${FALLBACK_SUBREDDIT}`,
    title: "Why do black hole accretion disks glow orange on one side and brighter white on the approaching side? (Relativistic beaming explained)",
    ups: 2940,
    num_comments: 189,
    thumbnail: "assets/story-blackhole.svg",
    permalink: FALLBACK_SUBREDDIT_URL
  },
  {
    id: "r4",
    subreddit: `r/${FALLBACK_SUBREDDIT}`,
    title: "InSight seismic inversion points to a fractured mid-crust water reservoir 12 km beneath Elysium Planitia on Mars",
    ups: 2410,
    num_comments: 174,
    thumbnail: "assets/story-mars.svg",
    permalink: FALLBACK_SUBREDDIT_URL
  },
  {
    id: "r5",
    subreddit: `r/${FALLBACK_SUBREDDIT}`,
    title: "PSA: Jupiter and Saturn alignment peaks this week—here are the best binoculars and phone adapter tips for beginners",
    ups: 1875,
    num_comments: 94,
    thumbnail: "assets/story-jupiter.svg",
    permalink: FALLBACK_SUBREDDIT_URL
  },
  {
    id: "r6",
    subreddit: `r/${FALLBACK_SUBREDDIT}`,
    title: "Scale check: The Moon drifts 3.8 cm farther away every year—measured to millimeter precision using Apollo retroreflectors",
    ups: 1520,
    num_comments: 81,
    thumbnail: "assets/story-moon.svg",
    permalink: FALLBACK_SUBREDDIT_URL
  }
];

// ---------------------------------------------------------
// 3b. Daily Space News & Cosmo Explorer Updates Data
// ---------------------------------------------------------
const COSMO_EXPLORER_UPDATES = [
  {
    id: "cosmo-apod-daily",
    kind: "cosmo",
    source: "Cosmo Explorer Dispatch",
    title: "Daily NASA 4K Wallpaper & Sky Briefing Updated",
    summary:
      "Today's NASA Astronomy Picture of the Day is live with one-click 4K wallpaper download and full astrophysicist notes.",
    publishedAt: new Date().toISOString(),
    url: "#nasa-wallpaper",
    tags: ["#NASA", "#CosmoExplorer"]
  },
  {
    id: "cosmo-yt-drop",
    kind: "cosmo",
    source: "Cosmo Explorer YouTube",
    title: "New Visual Deep Dive: James Webb & Black Hole Event Horizons",
    summary:
      "Watch our latest space breakdown directly on the Cosmo Explorer YouTube channel—covering JWST exoplanet spectra and tidal disruption flares.",
    publishedAt: getOffsetDateStr(0) + "T09:00:00Z",
    url: CONFIG.YOUTUBE_URL || "https://youtube.com/@cosmoexploreryt?si=hkpdu3wqxEWt880t",
    tags: ["#JamesWebb", "#BlackHole", "#CosmoExplorer"]
  },
  {
    id: "cosmo-channel-alert",
    kind: "cosmo",
    source: "Cosmo Explorer Community",
    title: "Daily Night-Sky Alerts Now Streaming on WhatsApp & Reddit",
    summary:
      "Get instant comet visibility windows, meteor shower peaks, and ISS pass alerts directly on our WhatsApp Channel and Reddit community.",
    publishedAt: getOffsetDateStr(-1) + "T16:30:00Z",
    url: CONFIG.WHATSAPP_URL || "https://whatsapp.com/channel/0029VbCFef4Jf05WqBvGhC16",
    tags: ["#MilkyWay", "#CosmoExplorer"]
  }
];

const FALLBACK_SPACE_NEWS = [
  {
    id: "space-jwst-exo",
    kind: "space",
    source: "NASA / JWST Science",
    title: "James Webb Maps Thermal Weather & Water Vapor Across Distant Exoplanet",
    summary:
      "Mid-infrared spectroscopy reveals day-to-night heat transport and high-altitude silicate cloud decks on a closely orbiting giant world.",
    publishedAt: new Date().toISOString(),
    url: "https://science.nasa.gov/mission/webb/",
    tags: ["#JamesWebb", "#NASA"]
  },
  {
    id: "space-mars-subsurface",
    kind: "space",
    source: "Planetary Science",
    title: "Mars Crustal Seismic Models Point to Deep Liquid Water Reservoirs",
    summary:
      "Geophysical modeling of InSight seismic waves suggests liquid water remains trapped inside fractured rock miles below the Martian surface.",
    publishedAt: getOffsetDateStr(-1) + "T14:00:00Z",
    url: "https://science.nasa.gov/mars/",
    tags: ["#Mars", "#NASA"]
  },
  {
    id: "space-blackhole-jet",
    kind: "space",
    source: "High-Energy Astrophysics",
    title: "Observatories Track Relativistic Plasma Jet Launched After Star Disruption",
    summary:
      "Coordinated X-ray and radio campaigns captured shockwaves forming hours after a supermassive black hole tore apart a passing star.",
    publishedAt: getOffsetDateStr(-1) + "T08:15:00Z",
    url: "https://science.nasa.gov/universe/black-holes/",
    tags: ["#BlackHole", "#NASA"]
  }
];

// ---------------------------------------------------------
// 4. Did You Know? Space Facts (Rotates every 10s)
// ---------------------------------------------------------
const SPACE_FACTS = [
  {
    fact: "One day on Venus is longer than one year on Venus: it takes 243 Earth days to rotate once, yet only 225 Earth days to orbit the Sun.",
    source: "NASA Solar System Exploration"
  },
  {
    fact: "A single teaspoon of neutron star matter would weigh roughly 4 billion tons on Earth—about as much as Mount Everest compressed into a sugar cube.",
    source: "Chandra X-ray Center"
  },
  {
    fact: "Light leaving the Sun's surface reaches Earth in 8 minutes and 20 seconds, but photons born in the Sun's core bounce for over 100,000 years first.",
    source: "NASA Heliophysics Division"
  },
  {
    fact: "Saturn's icy moon Enceladus vents giant plumes of salty water vapor from a global subsurface ocean warmed by tidal flexing.",
    source: "Cassini-Huygens Mission Archive"
  },
  {
    fact: "The Milky Way and Andromeda galaxies are approaching each other at ~110 km/s, yet because stars are so far apart, almost none will collide.",
    source: "Hubble Space Telescope Science Institute"
  },
  {
    fact: "The James Webb Space Telescope operates at -233°C (-388°F) behind a tennis-court-sized five-layer sunshield at Lagrange Point L2.",
    source: "NASA Goddard Space Flight Center"
  }
];

// ---------------------------------------------------------
// 5. Application State
// ---------------------------------------------------------
const state = {
  currentPage: "home",
  searchQuery: "",
  activeTag: "",
  updateFilter: "all",
  dailyUpdates: [],
  currentApod: FALLBACK_APOD,
  previousApods: FALLBACK_PREVIOUS_DAYS,
  redditPosts: [],
  activeStory: null,
  factCategory: "All",
  factSkipOffset: 0,
  currentFact: null
};

// ---------------------------------------------------------
// 6. Utility Helpers
// ---------------------------------------------------------
function getOffsetDateStr(offsetDays, baseDateStr = null) {
  const base = baseDateStr ? new Date(`${baseDateStr}T12:00:00Z`) : new Date();
  base.setUTCDate(base.getUTCDate() + offsetDays);
  return base.toISOString().slice(0, 10);
}

function truncateText(text, maxLen = 210) {
  if (!text) return "";
  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen).trimEnd() + "...";
}

function formatNumber(num) {
  if (num >= 1000) return `${(num / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  return String(num);
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.add("hidden");
  }, 3000);
}

function resolveApodImage(item) {
  if (!item) return "assets/apod-fallback.svg";
  if (item.media_type === "video") {
    return item.thumbnail_url || "assets/apod-fallback.svg";
  }
  return item.url || item.hdurl || "assets/apod-fallback.svg";
}

async function triggerImageDownload(url, filenameBase) {
  const safeName = (filenameBase || "cosmo-explorer-wallpaper")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error("Fetch failed");
    const blob = await res.blob();
    const ext = blob.type.includes("svg") ? "svg" : blob.type.includes("png") ? "png" : "jpg";
    const blobUrl = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = blobUrl;
    a.download = `${safeName}.${ext}`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(blobUrl), 2000);
    showToast("Wallpaper download started!");
  } catch {
    // Cross-origin fallback: open HD image in new tab so user can Save Image As
    window.open(url, "_blank", "noopener,noreferrer");
    showToast("Opened full-resolution image in a new tab.");
  }
}

// ---------------------------------------------------------
// 7. NASA APOD API Fetch & Daily Auto-Refresh
// ---------------------------------------------------------
async function fetchNasaApodToday() {
  const todayKey = new Date().toISOString().slice(0, 10);
  const cacheKey = `cosmo_apod_${todayKey}`;

  try {
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      const parsed = JSON.parse(cached);
      if (parsed && parsed.title) {
        return { ...parsed, sourceLabel: "Cached Today" };
      }
    }
  } catch {
    // Ignore storage read issues
  }

  try {
    const endpoint = `https://api.nasa.gov/planetary/apod?api_key=${encodeURIComponent(CONFIG.NASA_API_KEY)}&thumbs=true`;
    const response = await fetch(endpoint);
    if (!response.ok) throw new Error(`NASA APOD HTTP ${response.status}`);
    const data = await response.json();
    const normalized = { ...data, isFallback: false, sourceLabel: "NASA Live" };
    try {
      localStorage.setItem(cacheKey, JSON.stringify(normalized));
    } catch {
      // Ignore quota errors
    }
    return normalized;
  } catch (err) {
    console.warn("NASA APOD API unavailable, using fallback:", err.message);
    return { ...FALLBACK_APOD, sourceLabel: "Curated Archive" };
  }
}

async function fetchNasaPreviousThreeDays(anchorDateStr) {
  const endDate = getOffsetDateStr(-1, anchorDateStr);
  const startDate = getOffsetDateStr(-3, anchorDateStr);

  try {
    const endpoint = `https://api.nasa.gov/planetary/apod?api_key=${encodeURIComponent(
      CONFIG.NASA_API_KEY
    )}&start_date=${startDate}&end_date=${endDate}&thumbs=true`;
    const response = await fetch(endpoint);
    if (!response.ok) throw new Error(`NASA APOD range HTTP ${response.status}`);
    const list = await response.json();
    if (!Array.isArray(list) || list.length === 0) throw new Error("Empty range");
    return list.slice(-3).reverse();
  } catch {
    return FALLBACK_PREVIOUS_DAYS;
  }
}

function renderHeroApod(apod) {
  const skeleton = document.getElementById("hero-skeleton");
  const content = document.getElementById("hero-content");
  const img = document.getElementById("hero-img");
  const dateEl = document.getElementById("hero-date");
  const statusEl = document.getElementById("hero-status");
  const titleEl = document.getElementById("hero-title");
  const expEl = document.getElementById("hero-explanation");

  const imgSrc = resolveApodImage(apod);
  img.src = imgSrc;
  img.alt = `NASA Astronomy Picture of the Day: ${apod.title}`;
  img.onerror = () => {
    img.onerror = null;
    img.src = "assets/apod-fallback.svg";
  };

  dateEl.textContent = apod.date || FALLBACK_APOD.date;
  statusEl.textContent = apod.sourceLabel || (apod.isFallback ? "Curated Archive" : "NASA Live");
  titleEl.textContent = apod.title;
  expEl.textContent = truncateText(apod.explanation, 220);

  skeleton.classList.add("hidden");
  content.classList.remove("hidden");
}

function renderWallpaperSection(apod) {
  const skeleton = document.getElementById("wallpaper-skeleton");
  const panel = document.getElementById("wallpaper-panel");
  const img = document.getElementById("wallpaper-img");
  const dateEl = document.getElementById("wallpaper-date");
  const creditEl = document.getElementById("wallpaper-copyright");
  const titleEl = document.getElementById("wallpaper-title");
  const expEl = document.getElementById("wallpaper-explanation");

  const imgSrc = resolveApodImage(apod);
  img.src = imgSrc;
  img.alt = `${apod.title} — NASA Wallpaper of the Day`;
  img.onerror = () => {
    img.onerror = null;
    img.src = "assets/apod-fallback.svg";
  };

  dateEl.textContent = apod.date || FALLBACK_APOD.date;
  creditEl.textContent = apod.copyright ? `Credit: ${apod.copyright}` : "Credit: NASA / Public Domain";
  titleEl.textContent = apod.title;
  expEl.textContent = apod.explanation;

  skeleton.classList.add("hidden");
  panel.classList.remove("hidden");

  // Update NASA APOD 1-line strip inside Fact of the Day card
  const dykImg = document.getElementById("dyk-apod-img");
  const dykTitle = document.getElementById("dyk-apod-title");
  const dykLine = document.getElementById("dyk-apod-line");
  if (dykImg) {
    dykImg.src = imgSrc;
    dykImg.alt = apod.title;
    dykImg.onerror = () => {
      dykImg.onerror = null;
      dykImg.src = "assets/apod-fallback.svg";
    };
  }
  if (dykTitle) dykTitle.textContent = apod.title;
  if (dykLine) dykLine.textContent = truncateText(apod.explanation, 115);

  renderAccountUi();
}

function renderPreviousDays(items) {
  const grid = document.getElementById("previous-days-grid");
  grid.innerHTML = "";

  items.forEach((item, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "prev-day-card";
    if (state.currentApod.date === item.date) btn.classList.add("active");

    const img = document.createElement("img");
    img.src = resolveApodImage(item);
    img.alt = `NASA APOD ${item.date}: ${item.title}`;
    img.loading = "lazy";
    img.onerror = () => {
      img.onerror = null;
      img.src = `assets/apod-day${(idx % 3) + 1}.svg`;
    };

    const meta = document.createElement("div");
    const dateSpan = document.createElement("span");
    dateSpan.className = "prev-day-date";
    dateSpan.textContent = item.date;

    const titleSpan = document.createElement("span");
    titleSpan.className = "prev-day-title";
    titleSpan.textContent = item.title;

    meta.append(dateSpan, titleSpan);
    btn.append(img, meta);

    btn.addEventListener("click", () => {
      state.currentApod = item;
      renderWallpaperSection(item);
      document.querySelectorAll(".prev-day-card").forEach((c) => c.classList.remove("active"));
      btn.classList.add("active");
      showToast(`Viewing NASA APOD from ${item.date}`);
    });

    grid.appendChild(btn);
  });
}

async function loadNasaData() {
  const todayApod = await fetchNasaApodToday();
  state.currentApod = todayApod;
  renderHeroApod(todayApod);
  renderWallpaperSection(todayApod);

  const prevDays = await fetchNasaPreviousThreeDays(todayApod.isFallback ? null : todayApod.date);
  state.previousApods = prevDays;
  renderPreviousDays(prevDays);
}

// Auto-refresh daily when calendar day rolls over
function startDailyApodWatcher() {
  let lastCheckedDay = new Date().toISOString().slice(0, 10);
  setInterval(() => {
    const currentDay = new Date().toISOString().slice(0, 10);
    if (currentDay !== lastCheckedDay) {
      lastCheckedDay = currentDay;
      loadNasaData();
    }
  }, 60000);
}

// ---------------------------------------------------------
// 8. Reddit Community Posts (Replaceable fetchRedditPosts)
// ---------------------------------------------------------
/**
 * Easily replaceable Reddit fetcher.
 * Tries primary CONFIG.REDDIT_SUBREDDIT first, then fallback subreddits,
 * and falls back cleanly to realistic dummy posts if Reddit blocks/CORS fails.
 */
async function fetchRedditPosts() {
  try {
    const response = await fetch(`/api/reddit?_t=${Date.now()}`, { cache: "no-store" });
    if (response.ok) {
      const payload = await response.json();
      if (Array.isArray(payload?.posts) && payload.posts.length > 0) {
        return {
          posts: payload.posts,
          source: "Live posts from r/cosmoexplorers",
          isFallback: false
        };
      }
    }
  } catch {
    // Fall back to direct Cosmo Explorers Reddit community highlights
  }

  return {
    posts: DUMMY_REDDIT_POSTS,
    source: "Direct r/cosmoexplorers community highlights — tap any card or Join Reddit Community above.",
    isFallback: true
  };
}

function renderRedditPosts() {
  const skeletons = document.getElementById("reddit-skeletons");
  const grid = document.getElementById("reddit-grid");
  const query = state.searchQuery.trim().toLowerCase();

  const filtered = state.redditPosts.filter((post) => {
    if (!query) return true;
    return (
      post.title.toLowerCase().includes(query) ||
      post.subreddit.toLowerCase().includes(query)
    );
  });

  skeletons.classList.add("hidden");
  grid.classList.remove("hidden");
  grid.innerHTML = "";

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1;"><p>No Reddit community posts match "${escapeHtml(state.searchQuery)}".</p></div>`;
    return;
  }

  filtered.forEach((post) => {
    const card = document.createElement("article");
    card.className = "reddit-card reveal visible";

    card.innerHTML = `
      <div class="reddit-top">
        <div class="reddit-thumb">
          <img
            src="${escapeAttr(post.thumbnail)}"
            alt="${escapeAttr(post.title)}"
            loading="lazy"
            onerror="this.onerror=null;this.src='assets/reddit-fallback.svg';"
          />
        </div>
        <div>
          <span class="reddit-sub">${escapeHtml(post.subreddit)}</span>
          <h3 class="reddit-title">${escapeHtml(post.title)}</h3>
        </div>
      </div>
      <div class="reddit-footer">
        <div class="reddit-stats">
          <span title="Upvotes">▲ ${formatNumber(post.ups)}</span>
          <span title="Comments">💬 ${formatNumber(post.num_comments)}</span>
        </div>
        <a
          href="${escapeAttr(post.permalink)}"
          target="_blank"
          rel="noopener"
          class="btn btn-glass btn-xs"
        >View on Reddit ↗</a>
      </div>
    `;

    grid.appendChild(card);
  });
}

async function loadRedditSection() {
  const subTitle = document.getElementById("reddit-sub-title");
  const joinBtn = document.getElementById("join-reddit-btn");
  const noteEl = document.getElementById("reddit-source-note");

  const subName = CONFIG.REDDIT_SUBREDDIT || "cosmoexplorers";
  subTitle.textContent = subName;
  joinBtn.textContent = "Join Reddit Community";
  joinBtn.href = CONFIG.REDDIT_COMMUNITY_URL || "https://share.google/KHn0beW6zfC7a3xlj";

  const result = await fetchRedditPosts();
  state.redditPosts = result.posts;
  noteEl.textContent = result.source;
  renderRedditPosts();
}

// ---------------------------------------------------------
// 9. Today's Stories & Article Reader Modal
// ---------------------------------------------------------
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(str) {
  return escapeHtml(str).replace(/'/g, "&#39;");
}

function renderStories() {
  const grid = document.getElementById("stories-grid");
  const empty = document.getElementById("stories-empty");
  const filterBar = document.getElementById("active-filter-bar");
  const filterLabel = document.getElementById("active-filter-label");

  const query = state.searchQuery.trim().toLowerCase();
  const tag = state.activeTag;

  if (query || tag) {
    filterBar.classList.remove("hidden");
    const parts = [];
    if (tag) parts.push(`Tag: ${tag}`);
    if (query) parts.push(`Search: "${state.searchQuery.trim()}"`);
    filterLabel.textContent = parts.join(" • ");
  } else {
    filterBar.classList.add("hidden");
  }

  const filtered = STORIES.filter((story) => {
    const matchesTag = !tag || story.tags.includes(tag);
    const matchesQuery =
      !query ||
      story.title.toLowerCase().includes(query) ||
      story.excerpt.toLowerCase().includes(query) ||
      story.category.toLowerCase().includes(query) ||
      story.tags.some((t) => t.toLowerCase().includes(query));
    return matchesTag && matchesQuery;
  });

  grid.innerHTML = "";
  if (filtered.length === 0) {
    empty.classList.remove("hidden");
    return;
  }
  empty.classList.add("hidden");

  filtered.forEach((story) => {
    const card = document.createElement("article");
    card.className = "story-card reveal visible";
    const saved = isItemBookmarked(`story:${story.id}`);

    card.innerHTML = `
      <div class="story-thumb">
        <img
          src="${escapeAttr(story.image)}"
          alt="${escapeAttr(story.alt)}"
          loading="lazy"
          onerror="this.onerror=null;this.src='${escapeAttr(story.fallbackImage)}';"
        />
        <span class="story-tag">${escapeHtml(story.category)}</span>
      </div>
      <div class="story-body">
        <h3 class="story-title">${escapeHtml(story.title)}</h3>
        <p class="story-excerpt">${escapeHtml(story.excerpt)}</p>
        <div class="story-meta">
          <div class="story-author-info">
            <span class="story-author-name">${escapeHtml(story.author)}</span>
            <span>${escapeHtml(story.time)} &bull; ${escapeHtml(story.readTime)}</span>
          </div>
          <div style="display:flex;gap:6px;align-items:center;">
            <button type="button" class="btn btn-glass btn-xs bookmark-btn ${saved ? "saved" : ""}" aria-label="Save story to profile">${saved ? "★ Saved" : "☆ Save"}</button>
            <button type="button" class="btn btn-glass btn-xs read-more-btn">Read More</button>
          </div>
        </div>
      </div>
    `;

    card.querySelector(".bookmark-btn").addEventListener("click", () => {
      toggleBookmark({
        id: `story:${story.id}`,
        type: "Story",
        title: story.title,
        meta: `${story.category} • ${story.readTime}`,
        storyId: story.id
      });
    });
    card.querySelector(".read-more-btn").addEventListener("click", () => openArticleModal(story));
    grid.appendChild(card);
  });
}

function openArticleModal(story) {
  state.activeStory = story;
  markItemRead(`story:${story.id}`);

  const modal = document.getElementById("article-modal");
  const img = document.getElementById("modal-article-img");
  const cat = document.getElementById("modal-article-category");
  const info = document.getElementById("modal-article-info");
  const title = document.getElementById("modal-article-title");
  const content = document.getElementById("modal-article-content");
  const bmBtn = document.getElementById("modal-article-bookmark");

  img.src = story.image;
  img.alt = story.alt;
  img.onerror = () => {
    img.onerror = null;
    img.src = story.fallbackImage;
  };
  cat.textContent = story.category;
  info.textContent = `${story.author} • ${story.time} • ${story.readTime}`;
  title.textContent = story.title;
  content.innerHTML = story.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join("");

  if (bmBtn) {
    const saved = isItemBookmarked(`story:${story.id}`);
    bmBtn.textContent = saved ? "★ Saved" : "☆ Save Story";
    bmBtn.classList.toggle("saved", saved);
  }

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function openLightboxModal(apod) {
  const modal = document.getElementById("lightbox-modal");
  const img = document.getElementById("lightbox-img");
  const title = document.getElementById("lightbox-title");
  const date = document.getElementById("lightbox-date");

  const fullUrl = apod.hdurl || resolveApodImage(apod);
  img.src = fullUrl;
  img.alt = apod.title;
  img.onerror = () => {
    img.onerror = null;
    img.src = "assets/apod-fallback.svg";
  };
  title.textContent = apod.title;
  date.textContent = `${apod.date}${apod.copyright ? " • " + apod.copyright : ""}`;

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function openWallpaperModal(apod) {
  const modal = document.getElementById("wallpaper-modal");
  const img = document.getElementById("wp-modal-img");
  img.src = resolveApodImage(apod);
  img.alt = `Wallpaper preview: ${apod.title}`;
  img.onerror = () => {
    img.onerror = null;
    img.src = "assets/apod-fallback.svg";
  };

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeAllModals() {
  document.querySelectorAll(".modal").forEach((m) => m.classList.add("hidden"));
  document.body.style.overflow = "";
}

// ---------------------------------------------------------
// 10. 365-Day Fact Engine (Date-Based, 6 Categories, 30-Day Seen Tracking)
// ---------------------------------------------------------
function renderTodayFact() {
  const engine = window.COSMO_FACTS_ENGINE;
  if (!engine) return;

  const factObj = engine.getTodayFact(state.factCategory, state.factSkipOffset);
  state.currentFact = factObj;

  const factEl = document.getElementById("dyk-fact");
  const sourceEl = document.getElementById("dyk-source");
  const counterEl = document.getElementById("dyk-counter");
  const catBadge = document.getElementById("dyk-category-badge");

  if (factEl) factEl.textContent = factObj.fact;
  if (sourceEl) sourceEl.textContent = `Source: ${factObj.source}`;
  if (counterEl) counterEl.textContent = `Day ${factObj.dayNumber} / 365`;
  if (catBadge) catBadge.textContent = factObj.category;
}

function startFactRotation() {
  renderTodayFact();
}

// ---------------------------------------------------------
// 11. Theme, Starfield, Scroll Reveals & Event Wiring
// ---------------------------------------------------------
function initTheme() {
  const saved = localStorage.getItem("cosmo_theme") || "dark";
  document.documentElement.setAttribute("data-theme", saved);

  document.getElementById("theme-toggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("cosmo_theme", next);
    showToast(`Switched to ${next === "dark" ? "Deep Space Dark" : "Observatory Light"} theme`);
  });
}

function initStarfield() {
  const canvas = document.getElementById("starfield-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let stars = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const count = Math.min(180, Math.floor((canvas.width * canvas.height) / 9000));
    stars = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.4,
      alpha: Math.random() * 0.7 + 0.2,
      speed: (Math.random() * 0.015 + 0.004) * (Math.random() < 0.5 ? 1 : -1)
    }));
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const s of stars) {
      s.alpha += s.speed;
      if (s.alpha > 0.95 || s.alpha < 0.15) s.speed *= -1;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha.toFixed(2)})`;
      ctx.fill();
    }
    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener("resize", resize);
  draw();
}

function initScrollReveals() {
  const targets = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  targets.forEach((el) => observer.observe(el));
}

function wireEvents() {
  // Mobile menu drawer
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  menuBtn.addEventListener("click", () => {
    const isHidden = drawer.classList.toggle("hidden");
    menuBtn.setAttribute("aria-expanded", String(!isHidden));
  });
  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      drawer.classList.add("hidden");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  // Category icon smooth scroll
  document.querySelectorAll("[data-scroll-target]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.querySelector(btn.dataset.scrollTarget);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    });
  });

  // Search bar
  const searchInput = document.getElementById("search-input");
  const searchClear = document.getElementById("search-clear");
  searchInput.addEventListener("input", () => {
    state.searchQuery = searchInput.value;
    searchClear.classList.toggle("hidden", !searchInput.value);
    renderStories();
    renderRedditPosts();
    renderDailyUpdates();
  });
  searchClear.addEventListener("click", () => {
    searchInput.value = "";
    state.searchQuery = "";
    searchClear.classList.add("hidden");
    renderStories();
    renderRedditPosts();
    renderDailyUpdates();
  });

  // Tag filters (Trending Tags + Atlas quick filter buttons)
  const applyTagFilter = (tag) => {
    state.activeTag = state.activeTag === tag ? "" : tag;
    document.querySelectorAll(".tag-pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.tag === state.activeTag);
    });
    renderStories();
    document.getElementById("todays-stories").scrollIntoView({ behavior: "smooth" });
  };

  document.querySelectorAll(".tag-pill, .atlas-filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyTagFilter(btn.dataset.tag));
  });

  const resetAllFilters = () => {
    state.activeTag = "";
    state.searchQuery = "";
    searchInput.value = "";
    searchClear.classList.add("hidden");
    document.querySelectorAll(".tag-pill").forEach((p) => p.classList.remove("active"));
    renderStories();
    renderRedditPosts();
    renderDailyUpdates();
  };

  document.getElementById("reset-filter-btn").addEventListener("click", resetAllFilters);
  document.getElementById("empty-reset-btn").addEventListener("click", resetAllFilters);

  // Hero & Wallpaper buttons
  document.getElementById("hero-view-btn").addEventListener("click", () => {
    openLightboxModal(state.currentApod);
  });
  document.getElementById("hero-download-btn").addEventListener("click", () => {
    triggerImageDownload(state.currentApod.hdurl || resolveApodImage(state.currentApod), state.currentApod.title);
  });
  document.getElementById("wp-download-btn").addEventListener("click", () => {
    triggerImageDownload(state.currentApod.hdurl || resolveApodImage(state.currentApod), state.currentApod.title);
  });
  document.getElementById("lightbox-download-btn").addEventListener("click", () => {
    triggerImageDownload(state.currentApod.hdurl || resolveApodImage(state.currentApod), state.currentApod.title);
  });
  document.getElementById("wp-set-btn").addEventListener("click", () => {
    openWallpaperModal(state.currentApod);
  });
  const wpSaveBtn = document.getElementById("wp-save-btn");
  if (wpSaveBtn) {
    wpSaveBtn.addEventListener("click", () => {
      const apod = state.currentApod;
      toggleBookmark({
        id: `apod:${apod.date || "today"}`,
        type: "NASA Wallpaper",
        title: apod.title,
        meta: `NASA APOD • ${apod.date || ""}`,
        url: apod.hdurl || resolveApodImage(apod)
      });
    });
  }
  const modalBmBtn = document.getElementById("modal-article-bookmark");
  if (modalBmBtn) {
    modalBmBtn.addEventListener("click", () => {
      const story = state.activeStory;
      if (!story) return;
      toggleBookmark({
        id: `story:${story.id}`,
        type: "Story",
        title: story.title,
        meta: `${story.category} • ${story.readTime}`,
        storyId: story.id
      });
    });
  }
  document.getElementById("wp-modal-download").addEventListener("click", () => {
    triggerImageDownload(state.currentApod.hdurl || resolveApodImage(state.currentApod), state.currentApod.title);
  });
  document.getElementById("wp-modal-ambient").addEventListener("click", () => {
    const imgUrl = resolveApodImage(state.currentApod);
    document.body.style.backgroundImage = `linear-gradient(rgba(5,5,16,0.82), rgba(5,5,16,0.92)), url('${imgUrl}')`;
    document.body.style.backgroundSize = "cover";
    document.body.style.backgroundAttachment = "fixed";
    closeAllModals();
    showToast("Applied NASA Wallpaper as ambient page backdrop!");
  });

  document.getElementById("wp-share-btn").addEventListener("click", async () => {
    const shareUrl = state.currentApod.hdurl || window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({
          title: `NASA APOD: ${state.currentApod.title}`,
          text: "Check out today's NASA Astronomy Picture of the Day on Cosmo Explorer!",
          url: shareUrl
        });
        return;
      } catch {
        // User canceled or unsupported; fall back to copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast("Wallpaper link copied to share!");
    } catch {
      showToast("Copy link ready: " + shareUrl);
    }
  });

  document.getElementById("wp-copy-btn").addEventListener("click", async () => {
    const link = state.currentApod.hdurl || state.currentApod.url || window.location.href;
    try {
      await navigator.clipboard.writeText(link);
      showToast("NASA Wallpaper link copied to clipboard!");
    } catch {
      showToast("Link: " + link);
    }
  });

  // Fact of the Day: Next, "I already saw this" (30-day block), & 6 category pills
  document.getElementById("dyk-next-btn")?.addEventListener("click", () => {
    state.factSkipOffset += 1;
    renderTodayFact();
  });

  document.getElementById("dyk-seen-btn")?.addEventListener("click", () => {
    if (state.currentFact && window.COSMO_FACTS_ENGINE) {
      window.COSMO_FACTS_ENGINE.markFactSeen(state.currentFact.id);
      state.factSkipOffset += 1;
      renderTodayFact();
      showToast("Marked as seen — won't show again for 30 days!");
    }
  });

  document.querySelectorAll("[data-fact-cat]").forEach((pill) => {
    pill.addEventListener("click", () => {
      state.factCategory = pill.dataset.factCat;
      state.factSkipOffset = 0;
      document.querySelectorAll("[data-fact-cat]").forEach((p) => {
        p.classList.toggle("active", p === pill);
      });
      renderTodayFact();
    });
  });

  document.getElementById("refresh-reddit-btn")?.addEventListener("click", () => {
    showToast("Refreshing r/cosmoexplorers...");
    loadRedditSection();
  });

  // Newsletter form
  const form = document.getElementById("newsletter-form");
  const emailInput = document.getElementById("newsletter-email");
  const feedback = document.getElementById("newsletter-feedback");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = emailInput.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!valid) {
      feedback.textContent = "Please enter a valid email address.";
      feedback.className = "newsletter-feedback error";
      return;
    }
    localStorage.setItem("cosmo_subscriber_email", email);
    feedback.textContent = `Welcome aboard! Daily cosmic dispatches will arrive at ${email}.`;
    feedback.className = "newsletter-feedback success";
    emailInput.value = "";
    showToast("Subscribed to Cosmo Explorer Daily!");
  });

  // Modal close handlers
  document.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closeAllModals);
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllModals();
  });

  // Footer & Community links from config.js
  const usernameEl = document.getElementById("footer-username");
  const footerRedditLink = document.getElementById("footer-reddit-link");
  const redditUrl = CONFIG.REDDIT_COMMUNITY_URL || "https://share.google/KHn0beW6zfC7a3xlj";

  if (usernameEl && CONFIG.REDDIT_USERNAME) {
    usernameEl.textContent = `u/${CONFIG.REDDIT_USERNAME}`;
  }
  if (footerRedditLink) {
    footerRedditLink.href = redditUrl;
  }

  const linkMap = {
    whatsapp: CONFIG.WHATSAPP_URL,
    telegram: CONFIG.TELEGRAM_URL,
    youtube: CONFIG.YOUTUBE_URL,
    reddit: redditUrl
  };
  document.querySelectorAll("[data-community-link]").forEach((el) => {
    const url = linkMap[el.dataset.communityLink];
    if (url) el.href = url;
  });

  const waBtn = document.getElementById("whatsapp-community-btn");
  const tgBtn = document.getElementById("telegram-community-btn");
  const ytBtn = document.getElementById("youtube-community-btn");
  const footerWa = document.getElementById("footer-whatsapp-link");
  const footerTg = document.getElementById("footer-telegram-link");
  const footerYt = document.getElementById("footer-youtube-link");
  if (waBtn && CONFIG.WHATSAPP_URL) waBtn.href = CONFIG.WHATSAPP_URL;
  if (tgBtn && CONFIG.TELEGRAM_URL) tgBtn.href = CONFIG.TELEGRAM_URL;
  if (ytBtn && CONFIG.YOUTUBE_URL) ytBtn.href = CONFIG.YOUTUBE_URL;
  if (footerWa && CONFIG.WHATSAPP_URL) footerWa.href = CONFIG.WHATSAPP_URL;
  if (footerTg && CONFIG.TELEGRAM_URL) footerTg.href = CONFIG.TELEGRAM_URL;
  if (footerYt && CONFIG.YOUTUBE_URL) footerYt.href = CONFIG.YOUTUBE_URL;

  wireDailyUpdatesEvents();
  wireAccountAndProfileEvents();
}

function startFactRotationAfterManualAdvance() {
  showFact(state.factIndex + 1);
  clearInterval(state.factTimerId);
  state.factTimerId = setInterval(() => {
    showFact(state.factIndex + 1);
  }, CONFIG.FACT_ROTATION_MS);
}

// ---------------------------------------------------------
// 12. Daily Space News & Cosmo Explorer Updates Feed
// ---------------------------------------------------------
function inferSpaceTags(text) {
  const lower = (text || "").toLowerCase();
  const tags = [];
  if (lower.includes("webb") || lower.includes("jwst")) tags.push("#JamesWebb");
  if (lower.includes("mars") || lower.includes("rover") || lower.includes("perseverance")) tags.push("#Mars");
  if (lower.includes("black hole") || lower.includes("horizon")) tags.push("#BlackHole");
  if (lower.includes("milky way") || lower.includes("galaxy") || lower.includes("nebula")) tags.push("#MilkyWay");
  if (lower.includes("nasa") || lower.includes("artemis") || lower.includes("iss") || tags.length === 0) {
    tags.push("#NASA");
  }
  return Array.from(new Set(tags));
}

function formatUpdateDate(isoStr) {
  if (!isoStr) return "Today";
  const d = new Date(isoStr);
  if (Number.isNaN(d.getTime())) return "Today";
  const today = new Date().toISOString().slice(0, 10);
  const itemDay = d.toISOString().slice(0, 10);
  if (itemDay === today) return "Today";
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

async function fetchLiveSpaceNews() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7500);

  try {
    const res = await fetch(`/api/news?_t=${Date.now()}`, {
      cache: "no-store",
      signal: controller.signal
    });
    clearTimeout(timer);
    if (res.ok) {
      const payload = await res.json();
      if (Array.isArray(payload?.items) && payload.items.length > 0) {
        return { isLive: true, items: payload.items };
      }
    }
  } catch {
    clearTimeout(timer);
  }

  // Fallback to direct Spaceflight News API if /api/news is unavailable locally
  try {
    const endpoint = CONFIG.SPACE_NEWS_API_URL || "https://api.spaceflightnewsapi.net/v4/articles/?limit=6";
    const res = await fetch(`${endpoint}&_t=${Date.now()}`);
    if (res.ok) {
      const payload = await res.json();
      const results = payload?.results;
      if (Array.isArray(results) && results.length > 0) {
        return {
          isLive: true,
          items: results.slice(0, 6).map((item) => ({
            id: `snapi-${item.id}`,
            kind: "space",
            source: item.news_site || "Space News",
            title: item.title,
            summary: item.summary || "Read the full breaking spaceflight and astronomy dispatch.",
            publishedAt: item.published_at || new Date().toISOString(),
            url: item.url || "https://science.nasa.gov/",
            tags: inferSpaceTags(`${item.title} ${item.summary}`)
          }))
        };
      }
    }
  } catch {
    // Fall back to curated offline dispatches
  }

  return { isLive: false, items: FALLBACK_SPACE_NEWS };
}

async function loadDailyUpdates() {
  const skeletons = document.getElementById("updates-skeletons");
  const grid = document.getElementById("updates-grid");
  const noteEl = document.getElementById("updates-source-note");
  const refreshedEl = document.getElementById("updates-last-refreshed");

  if (skeletons) skeletons.classList.remove("hidden");
  if (grid) grid.classList.add("hidden");

  const spaceResult = await fetchLiveSpaceNews();
  const combined = [...spaceResult.items, ...COSMO_EXPLORER_UPDATES].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );

  state.dailyUpdates = combined;
  if (noteEl) {
    noteEl.textContent = spaceResult.isLive
      ? "Live breaking news from NASA, Space.com, ESA, Spaceflight News & r/cosmoexplorers."
      : "Showing today's curated Space News & Cosmo Explorer dispatches.";
  }
  if (refreshedEl) {
    refreshedEl.textContent = `Last refreshed: ${new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    })}`;
  }

  renderDailyUpdates();
  renderHomePreviews();
  renderAccountUi();
}

function getFilteredDailyUpdates() {
  const query = state.searchQuery.trim().toLowerCase();
  const user = getActiveUser();
  const userTopics = user?.topics || [];

  return state.dailyUpdates.filter((item) => {
    const src = (item.source || "").toLowerCase();
    if (state.updateFilter === "NASA" && !src.includes("nasa")) return false;
    if (state.updateFilter === "Space.com" && !src.includes("space.com")) return false;
    if (state.updateFilter === "ESA" && !src.includes("esa")) return false;
    if (state.updateFilter === "Reddit" && !src.includes("reddit") && !src.includes("cosmoexplorers")) {
      return false;
    }
    if (state.updateFilter === "foryou" && userTopics.length > 0) {
      const matchesTopic = item.tags.some((t) => userTopics.includes(t));
      if (!matchesTopic) return false;
    }
    if (query) {
      const hay = `${item.title} ${item.summary} ${item.source} ${item.tags.join(" ")}`.toLowerCase();
      if (!hay.includes(query)) return false;
    }
    return true;
  });
}

function renderDailyUpdates() {
  const skeletons = document.getElementById("updates-skeletons");
  const grid = document.getElementById("updates-grid");
  if (!grid || !skeletons) return;

  const user = getActiveUser();
  const readSet = new Set(user?.readIds || []);
  const items = getFilteredDailyUpdates();

  skeletons.classList.add("hidden");
  grid.classList.remove("hidden");
  grid.innerHTML = "";

  if (items.length === 0) {
    grid.innerHTML = `<div class="empty-state" style="grid-column: 1 / -1;"><p>No daily updates match this filter yet. Try switching tabs or clearing search.</p></div>`;
    return;
  }

  items.forEach((item) => {
    const card = document.createElement("article");
    card.className = "update-card reveal visible";
    const isSaved = isItemBookmarked(`update:${item.id}`);
    const isUnread = !readSet.has(`update:${item.id}`);
    const badgeClass = item.kind === "cosmo" ? "update-badge-cosmo" : "update-badge-space";
    const kindLabel = item.kind === "cosmo" ? "Cosmo Explorer" : "Space News";
    const isInternal = item.url.startsWith("#");

    card.innerHTML = `
      <div class="update-card-top">
        <span class="update-source-pill ${badgeClass}">${escapeHtml(kindLabel)} &bull; ${escapeHtml(item.source)}</span>
        <span class="update-new-pill">${isUnread ? "● New" : "✓ Read"}</span>
      </div>
      <h3 class="update-title">${escapeHtml(item.title)}</h3>
      <p class="update-summary">${escapeHtml(item.summary)}</p>
      <div class="update-meta-row">
        <span>${escapeHtml(formatUpdateDate(item.publishedAt))}</span>
        <span>${escapeHtml(item.tags.slice(0, 3).join(" "))}</span>
      </div>
      <div class="update-footer">
        <button type="button" class="btn btn-glass btn-xs bookmark-btn ${isSaved ? "saved" : ""}">
          ${isSaved ? "★ Saved" : "☆ Save"}
        </button>
        <a
          href="${escapeAttr(item.url)}"
          ${isInternal ? "" : 'target="_blank" rel="noopener"'}
          class="btn btn-primary btn-xs update-read-link"
        >Open Update &rarr;</a>
      </div>
    `;

    card.querySelector(".bookmark-btn").addEventListener("click", () => {
      toggleBookmark({
        id: `update:${item.id}`,
        type: kindLabel,
        title: item.title,
        meta: `${item.source} • ${formatUpdateDate(item.publishedAt)}`,
        url: item.url
      });
    });

    card.querySelector(".update-read-link").addEventListener("click", () => {
      markItemRead(`update:${item.id}`);
    });

    grid.appendChild(card);
  });
}

function wireDailyUpdatesEvents() {
  document.querySelectorAll("[data-update-filter]").forEach((tab) => {
    tab.addEventListener("click", () => {
      state.updateFilter = tab.dataset.updateFilter;
      document.querySelectorAll("[data-update-filter]").forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderDailyUpdates();
    });
  });

  const refreshBtn = document.getElementById("refresh-updates-btn");
  if (refreshBtn) {
    refreshBtn.addEventListener("click", () => {
      showToast("Refreshing live Space & Cosmo Explorer news...");
      loadDailyUpdates();
    });
  }

  const notifyBtn = document.getElementById("open-notify-settings-btn");
  if (notifyBtn) {
    notifyBtn.addEventListener("click", () => {
      openProfileModal("signup");
      document.querySelector('[data-profile-tab="prefs"]')?.click();
    });
  }
}

async function requestDailyNotifications() {
  if (!("Notification" in window)) {
    showToast("Browser notifications aren't supported here—join our WhatsApp Channel for live phone alerts!");
    return;
  }

  let permission = Notification.permission;
  if (permission === "default") {
    permission = await Notification.requestPermission();
  }

  if (permission === "granted") {
    updateActiveUser((u) => ({
      ...u,
      prefs: { ...u.prefs, browserNotify: true }
    }));
    try {
      new Notification("Cosmo Explorer Daily Updates Active 🪐", {
        body: "You'll get NASA APOD, breaking Space News, and Cosmo Explorer drops!"
      });
    } catch {
      // Ignore environments blocking constructor
    }
    showToast("Daily Space & Cosmo Explorer alerts enabled!");
  } else {
    showToast("Notifications blocked by browser. Use WhatsApp Channel or Telegram for instant updates!");
  }
}

// ---------------------------------------------------------
// 13. Saved User Accounts & Personal Explorer Profile
// ---------------------------------------------------------
const ACCOUNTS_STORAGE_KEY = "cosmo_accounts_v1";
const ACTIVE_USER_KEY = "cosmo_active_user_v1";

function hashPasscode(str) {
  let hash = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return (hash >>> 0).toString(16);
}

function getAccounts() {
  try {
    const raw = localStorage.getItem(ACCOUNTS_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveAccounts(accounts) {
  try {
    localStorage.setItem(ACCOUNTS_STORAGE_KEY, JSON.stringify(accounts));
  } catch {
    showToast("Could not save profile to local browser storage.");
  }
}

function getActiveUser() {
  const activeId = localStorage.getItem(ACTIVE_USER_KEY);
  if (!activeId) return null;
  return getAccounts().find((acc) => acc.id === activeId) || null;
}

function setActiveUserId(userId) {
  if (userId) {
    localStorage.setItem(ACTIVE_USER_KEY, userId);
  } else {
    localStorage.removeItem(ACTIVE_USER_KEY);
  }
}

function updateActiveUser(updater) {
  const activeId = localStorage.getItem(ACTIVE_USER_KEY);
  if (!activeId) return null;
  const accounts = getAccounts();
  const idx = accounts.findIndex((a) => a.id === activeId);
  if (idx === -1) return null;

  const updated = updater(accounts[idx]);
  accounts[idx] = updated;
  saveAccounts(accounts);
  renderAccountUi();
  return updated;
}

function getExplorerRank(user) {
  const score = (user?.bookmarks?.length || 0) + (user?.readIds?.length || 0);
  if (score >= 10) return "Cosmic Commander";
  if (score >= 5) return "Deep Space Navigator";
  if (score >= 2) return "Stellar Explorer";
  return "Orbital Cadet";
}

function isItemBookmarked(itemId) {
  const user = getActiveUser();
  if (!user) return false;
  return (user.bookmarks || []).some((b) => b.id === itemId);
}

function markItemRead(itemId) {
  const user = getActiveUser();
  if (!user || (user.readIds || []).includes(itemId)) return;
  updateActiveUser((u) => ({
    ...u,
    readIds: [...(u.readIds || []), itemId]
  }));
  renderDailyUpdates();
}

function toggleBookmark(item) {
  const user = getActiveUser();
  if (!user) {
    openProfileModal("signup");
    showToast("Create or sign in to your saved profile to bookmark items!");
    return;
  }

  const existing = (user.bookmarks || []).some((b) => b.id === item.id);
  updateActiveUser((u) => ({
    ...u,
    bookmarks: existing
      ? (u.bookmarks || []).filter((b) => b.id !== item.id)
      : [{ ...item, savedAt: new Date().toISOString() }, ...(u.bookmarks || [])]
  }));

  renderStories();
  renderDailyUpdates();
  if (state.activeStory && item.id === `story:${state.activeStory.id}`) {
    const bmBtn = document.getElementById("modal-article-bookmark");
    if (bmBtn) {
      bmBtn.textContent = existing ? "☆ Save Story" : "★ Saved";
      bmBtn.classList.toggle("saved", !existing);
    }
  }
  showToast(existing ? "Removed from your saved profile." : "Saved to your Personal Profile!");
}

function renderAccountUi() {
  const user = getActiveUser();
  const navAvatar = document.getElementById("account-nav-avatar");
  const navLabel = document.getElementById("account-nav-label");
  const unreadDot = document.getElementById("account-unread-dot");
  const mobileBtn = document.getElementById("mobile-account-btn");

  const missionAvatar = document.getElementById("mission-avatar");
  const missionGreeting = document.getElementById("mission-greeting");
  const missionSubtext = document.getElementById("mission-subtext");
  const missionBtn = document.getElementById("mission-profile-btn");

  const wpSaveBtn = document.getElementById("wp-save-btn");
  if (wpSaveBtn && state.currentApod) {
    const apodSaved = isItemBookmarked(`apod:${state.currentApod.date || "today"}`);
    wpSaveBtn.textContent = apodSaved ? "★ Saved to Profile" : "☆ Save to Profile";
    wpSaveBtn.classList.toggle("saved", apodSaved);
  }

  const unreadCount = state.dailyUpdates.filter(
    (u) => !(user?.readIds || []).includes(`update:${u.id}`)
  ).length;

  const updatesBadge = document.getElementById("updates-unread-badge");
  if (updatesBadge) {
    updatesBadge.innerHTML = `<span class="pulse-dot" aria-hidden="true"></span> ${
      unreadCount > 0 ? `${unreadCount} New Daily Updates` : "All Caught Up Today"
    }`;
  }

  if (user) {
    const rank = getExplorerRank(user);
    const savedCount = (user.bookmarks || []).length;
    if (navAvatar) navAvatar.textContent = user.avatar || "🧑‍🚀";
    if (navLabel) navLabel.textContent = user.name;
    if (unreadDot) unreadDot.classList.toggle("hidden", unreadCount === 0);
    if (mobileBtn) mobileBtn.textContent = `${user.avatar || "🧑‍🚀"} ${user.name} (@${user.handle}) — Profile`;

    if (missionAvatar) missionAvatar.textContent = user.avatar || "🧑‍🚀";
    if (missionGreeting) missionGreeting.textContent = `Welcome back, ${user.name} (@${user.handle})`;
    if (missionSubtext) {
      missionSubtext.textContent = `${rank} • ${savedCount} saved • ${unreadCount} daily updates waiting`;
    }
    if (missionBtn) missionBtn.textContent = "Open My Profile";
  } else {
    if (navAvatar) navAvatar.textContent = "🧑‍🚀";
    if (navLabel) navLabel.textContent = "Sign In";
    if (unreadDot) unreadDot.classList.add("hidden");
    if (mobileBtn) mobileBtn.textContent = "🧑‍🚀 My Profile / Sign In";

    if (missionAvatar) missionAvatar.textContent = "🧑‍🚀";
    if (missionGreeting) missionGreeting.textContent = "Personalize Cosmo Explorer";
    if (missionSubtext) {
      missionSubtext.textContent =
        "Create a saved account to get your personal profile, bookmarks & daily space news.";
    }
    if (missionBtn) missionBtn.textContent = "Sign In / Create Account";
  }

  const profileModal = document.getElementById("profile-modal");
  if (profileModal && !profileModal.classList.contains("hidden")) {
    renderProfileModalBody();
  }
}

function openProfileModal(authTab = "signup") {
  const modal = document.getElementById("profile-modal");
  if (!modal) return;
  renderProfileModalBody(authTab);
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function renderProfileModalBody(defaultAuthTab = "signup") {
  const user = getActiveUser();
  const authView = document.getElementById("auth-view");
  const dashView = document.getElementById("profile-dashboard");

  if (!user) {
    authView.classList.remove("hidden");
    dashView.classList.add("hidden");
    switchAuthTab(defaultAuthTab);
    renderSavedAccountsQuickChips();
    return;
  }

  authView.classList.add("hidden");
  dashView.classList.remove("hidden");

  document.getElementById("profile-avatar-display").textContent = user.avatar || "🧑‍🚀";
  document.getElementById("profile-display-name").textContent = user.name;
  document.getElementById("profile-rank-badge").textContent = getExplorerRank(user);
  document.getElementById("profile-handle-email").textContent = `@${user.handle} • ${user.email}`;
  document.getElementById("profile-member-since").textContent = `Saved profile since ${new Date(
    user.createdAt
  ).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}`;
  document.getElementById("profile-bio-text").textContent =
    user.bio || "Exploring NASA APOD, deep sky wonders, and daily spaceflight dispatches.";

  document.getElementById("stat-bookmarks").textContent = String((user.bookmarks || []).length);
  document.getElementById("stat-read").textContent = String((user.readIds || []).length);
  document.getElementById("stat-topics").textContent = String((user.topics || []).length);

  // Sync 3 Notification Settings toggles (Default = OFF)
  const guestNotify = getGuestNotifyPrefs();
  const notifyPrefs = user ? user.prefs || {} : guestNotify;
  const prefFact9am = document.getElementById("pref-daily-fact-9am");
  const prefBreaking = document.getElementById("pref-breaking-news");
  const prefNoNotify = document.getElementById("pref-no-notifications");
  if (prefFact9am) prefFact9am.checked = Boolean(notifyPrefs.dailyFact9am);
  if (prefBreaking) prefBreaking.checked = Boolean(notifyPrefs.breakingNewsOnly);
  if (prefNoNotify) prefNoNotify.checked = Boolean(notifyPrefs.noNotifications);

  const previewEl = document.getElementById("notify-preview-text");
  if (previewEl) {
    previewEl.textContent = "Tomorrow: Did you know Neptune has winds of 2000 km/h?";
  }

  document.querySelectorAll("#profile-topics-picker .topic-chip").forEach((chip) => {
    chip.classList.toggle("active", (user.topics || []).includes(chip.dataset.topic));
  });

  renderProfileFeedTab(user);
  renderProfileSavedTab(user);
}

function renderSavedAccountsQuickChips() {
  const container = document.getElementById("saved-accounts-quick");
  if (!container) return;
  const accounts = getAccounts();
  if (accounts.length === 0) {
    container.classList.add("hidden");
    return;
  }

  container.classList.remove("hidden");
  container.innerHTML = `<span style="color:var(--text-muted)">Saved on this device:</span>`;
  accounts.forEach((acc) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-glass btn-xs";
    btn.textContent = `${acc.avatar || "🧑‍🚀"} ${acc.name} (@${acc.handle})`;
    btn.addEventListener("click", () => {
      document.getElementById("signin-identifier").value = acc.email;
      document.getElementById("signin-password").focus();
    });
    container.appendChild(btn);
  });
}

function renderProfileFeedTab(user) {
  const pane = document.getElementById("profile-tab-feed");
  if (!pane) return;
  const topics = user.topics || [];
  const allowSpace = user.prefs?.dailySpace !== false;
  const allowCosmo = user.prefs?.dailyCosmo !== false;

  const personalized = state.dailyUpdates.filter((item) => {
    if (item.kind === "space" && !allowSpace) return false;
    if (item.kind === "cosmo" && !allowCosmo) return false;
    if (topics.length === 0) return true;
    return item.tags.some((t) => topics.includes(t));
  });

  const list = personalized.length > 0 ? personalized : state.dailyUpdates.slice(0, 4);
  pane.innerHTML = "";

  list.slice(0, 5).forEach((item) => {
    const row = document.createElement("div");
    row.className = "saved-item-row";
    const isInternal = item.url.startsWith("#");
    row.innerHTML = `
      <div>
        <h4>${escapeHtml(item.title)}</h4>
        <p>${escapeHtml(item.source)} &bull; ${escapeHtml(formatUpdateDate(item.publishedAt))} &bull; ${escapeHtml(item.tags.join(" "))}</p>
      </div>
      <a href="${escapeAttr(item.url)}" ${isInternal ? "" : 'target="_blank" rel="noopener"'} class="btn btn-glass btn-xs">Open</a>
    `;
    row.querySelector("a").addEventListener("click", () => {
      markItemRead(`update:${item.id}`);
      if (isInternal) closeAllModals();
    });
    pane.appendChild(row);
  });
}

function renderProfileSavedTab(user) {
  const pane = document.getElementById("profile-tab-saved");
  if (!pane) return;
  const bookmarks = user.bookmarks || [];
  pane.innerHTML = "";

  if (bookmarks.length === 0) {
    pane.innerHTML = `<div class="empty-state"><p>You haven't saved any stories, daily updates, or NASA wallpapers yet.</p></div>`;
    return;
  }

  bookmarks.forEach((bm) => {
    const row = document.createElement("div");
    row.className = "saved-item-row";
    row.innerHTML = `
      <div>
        <h4>${escapeHtml(bm.title)}</h4>
        <p>${escapeHtml(bm.type)} &bull; ${escapeHtml(bm.meta || "")}</p>
      </div>
      <div style="display:flex;gap:8px;flex-shrink:0;">
        <button type="button" class="btn btn-glass btn-xs open-bm-btn">View</button>
        <button type="button" class="btn btn-glass btn-xs remove-bm-btn">&times;</button>
      </div>
    `;

    row.querySelector(".open-bm-btn").addEventListener("click", () => {
      if (bm.storyId) {
        const story = STORIES.find((s) => s.id === bm.storyId);
        if (story) {
          closeAllModals();
          openArticleModal(story);
          return;
        }
      }
      if (bm.url) {
        if (bm.url.startsWith("#")) {
          closeAllModals();
          document.querySelector(bm.url)?.scrollIntoView({ behavior: "smooth" });
        } else {
          window.open(bm.url, "_blank", "noopener");
        }
      }
    });

    row.querySelector(".remove-bm-btn").addEventListener("click", () => {
      toggleBookmark(bm);
    });

    pane.appendChild(row);
  });
}

function switchAuthTab(tabName) {
  const signupForm = document.getElementById("signup-form");
  const signinForm = document.getElementById("signin-form");
  document.querySelectorAll("[data-auth-tab]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.authTab === tabName);
  });
  if (tabName === "signin") {
    signupForm.classList.add("hidden");
    signinForm.classList.remove("hidden");
  } else {
    signinForm.classList.add("hidden");
    signupForm.classList.remove("hidden");
  }
}

function wireAccountAndProfileEvents() {
  const openBtn = document.getElementById("account-nav-btn");
  const missionBtn = document.getElementById("mission-profile-btn");
  const mobileAccountBtn = document.getElementById("mobile-account-btn");

  [openBtn, missionBtn, mobileAccountBtn].forEach((btn) => {
    if (!btn) return;
    btn.addEventListener("click", () => {
      document.getElementById("mobile-drawer")?.classList.add("hidden");
      openProfileModal("signup");
    });
  });

  document.querySelectorAll("[data-auth-tab]").forEach((tab) => {
    tab.addEventListener("click", () => switchAuthTab(tab.dataset.authTab));
  });

  // Avatar & topic pickers on Sign Up
  document.querySelectorAll("#signup-avatar-picker .avatar-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#signup-avatar-picker .avatar-option").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });
  document.querySelectorAll("#signup-topics-picker .topic-chip").forEach((chip) => {
    chip.addEventListener("click", () => chip.classList.toggle("active"));
  });

  // Sign Up submission
  const signupForm = document.getElementById("signup-form");
  const signupFeedback = document.getElementById("signup-feedback");
  if (signupForm) {
    signupForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("signup-name").value.trim();
      const handle = document
        .getElementById("signup-handle")
        .value.trim()
        .replace(/^@+/, "")
        .toLowerCase();
      const email = document.getElementById("signup-email").value.trim().toLowerCase();
      const password = document.getElementById("signup-password").value;

      if (!name || !handle || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || password.length < 4) {
        signupFeedback.textContent = "Please enter your name, handle, valid email, and a 4+ character passcode.";
        signupFeedback.className = "form-feedback error";
        return;
      }

      const accounts = getAccounts();
      if (accounts.some((a) => a.email === email || a.handle === handle)) {
        signupFeedback.textContent = "An account with this email or handle already exists on this device—try Sign In.";
        signupFeedback.className = "form-feedback error";
        return;
      }

      const avatar =
        document.querySelector("#signup-avatar-picker .avatar-option.active")?.dataset.avatar || "🧑‍🚀";
      const topics = Array.from(document.querySelectorAll("#signup-topics-picker .topic-chip.active")).map(
        (c) => c.dataset.topic
      );

      const newUser = {
        id: `usr_${Date.now()}`,
        name,
        handle,
        email,
        passwordHash: hashPasscode(password),
        avatar,
        bio: "Exploring NASA APOD, deep sky discoveries & daily cosmic updates.",
        topics: topics.length > 0 ? topics : ["#NASA", "#CosmoExplorer"],
        prefs: { dailySpace: true, dailyCosmo: true, browserNotify: false },
        bookmarks: [],
        readIds: [],
        createdAt: new Date().toISOString()
      };

      accounts.push(newUser);
      saveAccounts(accounts);
      setActiveUserId(newUser.id);
      localStorage.setItem("cosmo_subscriber_email", email);

      signupFeedback.textContent = "";
      signupForm.reset();
      renderAccountUi();
      renderDailyUpdates();
      renderStories();
      showToast(`Welcome aboard, ${newUser.name}! Your profile is saved.`);
    });
  }

  // Sign In submission
  const signinForm = document.getElementById("signin-form");
  const signinFeedback = document.getElementById("signin-feedback");
  if (signinForm) {
    signinForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const identifier = document
        .getElementById("signin-identifier")
        .value.trim()
        .replace(/^@+/, "")
        .toLowerCase();
      const password = document.getElementById("signin-password").value;
      const hash = hashPasscode(password);

      const match = getAccounts().find(
        (a) => (a.email === identifier || a.handle === identifier) && a.passwordHash === hash
      );
      if (!match) {
        signinFeedback.textContent = "Incorrect email/handle or passcode. Try creating an account if you're new.";
        signinFeedback.className = "form-feedback error";
        return;
      }

      setActiveUserId(match.id);
      signinFeedback.textContent = "";
      signinForm.reset();
      renderAccountUi();
      renderDailyUpdates();
      renderStories();
      showToast(`Signed in as ${match.name}!`);
    });
  }

  // Profile Tabs
  document.querySelectorAll("[data-profile-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.profileTab;
      document.querySelectorAll("[data-profile-tab]").forEach((t) => t.classList.toggle("active", t === tab));
      document.getElementById("profile-tab-feed").classList.toggle("hidden", target !== "feed");
      document.getElementById("profile-tab-saved").classList.toggle("hidden", target !== "saved");
      document.getElementById("profile-tab-prefs").classList.toggle("hidden", target !== "prefs");
    });
  });

  // Edit Profile toggle & save
  const editToggle = document.getElementById("profile-edit-toggle");
  const editForm = document.getElementById("profile-edit-form");
  const editCancel = document.getElementById("edit-cancel-btn");
  if (editToggle && editForm) {
    editToggle.addEventListener("click", () => {
      const user = getActiveUser();
      if (!user) return;
      document.getElementById("edit-name").value = user.name;
      document.getElementById("edit-bio").value = user.bio || "";
      document.querySelectorAll("#edit-avatar-picker .avatar-option").forEach((b) => {
        b.classList.toggle("active", b.dataset.avatar === (user.avatar || "🧑‍🚀"));
      });
      editForm.classList.toggle("hidden");
    });
  }
  if (editCancel && editForm) {
    editCancel.addEventListener("click", () => editForm.classList.add("hidden"));
  }
  document.querySelectorAll("#edit-avatar-picker .avatar-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#edit-avatar-picker .avatar-option").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });
  if (editForm) {
    editForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("edit-name").value.trim();
      const bio = document.getElementById("edit-bio").value.trim();
      const avatar = document.querySelector("#edit-avatar-picker .avatar-option.active")?.dataset.avatar;
      if (!name) return;
      updateActiveUser((u) => ({
        ...u,
        name,
        bio,
        avatar: avatar || u.avatar
      }));
      editForm.classList.add("hidden");
      showToast("Personal profile updated!");
    });
  }

  // Sign out
  const signoutBtn = document.getElementById("profile-signout-btn");
  if (signoutBtn) {
    signoutBtn.addEventListener("click", () => {
      setActiveUserId(null);
      renderAccountUi();
      renderDailyUpdates();
      renderStories();
      showToast("Signed out. Your profile remains saved on this device.");
    });
  }

  // Profile topic chips & delivery checkboxes
  document.querySelectorAll("#profile-topics-picker .topic-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const topic = chip.dataset.topic;
      updateActiveUser((u) => {
        const exists = (u.topics || []).includes(topic);
        return {
          ...u,
          topics: exists ? u.topics.filter((t) => t !== topic) : [...(u.topics || []), topic]
        };
      });
      renderDailyUpdates();
    });
  });

  const GUEST_NOTIFY_KEY = "cosmo_guest_notify_v1";
  function getGuestNotifyPrefs() {
    try {
      const raw = localStorage.getItem(GUEST_NOTIFY_KEY);
      return raw ? JSON.parse(raw) : { dailyFact9am: false, breakingNewsOnly: false, noNotifications: false };
    } catch {
      return { dailyFact9am: false, breakingNewsOnly: false, noNotifications: false };
    }
  }
  function saveNotifyPrefs(nextPrefs) {
    const user = getActiveUser();
    if (user) {
      updateActiveUser((u) => ({ ...u, prefs: { ...(u.prefs || {}), ...nextPrefs } }));
    } else {
      localStorage.setItem(GUEST_NOTIFY_KEY, JSON.stringify(nextPrefs));
    }
  }

  const prefFact9am = document.getElementById("pref-daily-fact-9am");
  const prefBreaking = document.getElementById("pref-breaking-news");
  const prefNoNotify = document.getElementById("pref-no-notifications");

  async function handleNotifyEnable(key, label) {
    if (prefNoNotify) prefNoNotify.checked = false;
    let granted = true;
    if ("Notification" in window && Notification.permission === "default") {
      const res = await Notification.requestPermission();
      granted = res === "granted";
    } else if ("Notification" in window && Notification.permission === "denied") {
      granted = false;
    }

    if (!granted) {
      showToast("Browser notifications blocked. Enable them in browser settings or use WhatsApp Channel!");
    } else {
      showToast(`${label} turned ON!`);
    }

    saveNotifyPrefs({
      dailyFact9am: Boolean(prefFact9am?.checked),
      breakingNewsOnly: Boolean(prefBreaking?.checked),
      noNotifications: false,
      [key]: true
    });
  }

  prefFact9am?.addEventListener("change", () => {
    if (prefFact9am.checked) {
      handleNotifyEnable("dailyFact9am", "Daily Fact at 9 AM");
    } else {
      saveNotifyPrefs({
        dailyFact9am: false,
        breakingNewsOnly: Boolean(prefBreaking?.checked),
        noNotifications: Boolean(prefNoNotify?.checked)
      });
    }
  });

  prefBreaking?.addEventListener("change", () => {
    if (prefBreaking.checked) {
      handleNotifyEnable("breakingNewsOnly", "Breaking Space News Only");
    } else {
      saveNotifyPrefs({
        dailyFact9am: Boolean(prefFact9am?.checked),
        breakingNewsOnly: false,
        noNotifications: Boolean(prefNoNotify?.checked)
      });
    }
  });

  prefNoNotify?.addEventListener("change", () => {
    if (prefNoNotify.checked) {
      if (prefFact9am) prefFact9am.checked = false;
      if (prefBreaking) prefBreaking.checked = false;
      saveNotifyPrefs({ dailyFact9am: false, breakingNewsOnly: false, noNotifications: true });
      showToast("All notifications turned OFF.");
    } else {
      saveNotifyPrefs({
        dailyFact9am: Boolean(prefFact9am?.checked),
        breakingNewsOnly: Boolean(prefBreaking?.checked),
        noNotifications: false
      });
    }
  });
}

// ---------------------------------------------------------
// 14. Separate Page Router & Home Previews
// ---------------------------------------------------------
const VALID_PAGES = [
  "home",
  "daily-updates",
  "todays-stories",
  "deep-sky",
  "planets",
  "black-holes",
  "reddit-community",
  "nasa-wallpaper",
  "about"
];

function navigateToPage(pageName, updateHash = true) {
  const target = VALID_PAGES.includes(pageName) ? pageName : "home";
  state.currentPage = target;

  document.querySelectorAll(".page-view[data-page]").forEach((section) => {
    const pages = (section.dataset.page || "").split(/\s+/);
    const visible = pages.includes(target);
    section.classList.toggle("hidden", !visible);
    if (visible) {
      section.querySelectorAll(".reveal").forEach((el) => el.classList.add("visible"));
    }
  });

  document.querySelectorAll(".nav-link[data-route]").forEach((link) => {
    link.classList.toggle("active", link.dataset.route === target);
  });

  if (updateHash && window.location.hash !== `#${target}`) {
    history.pushState(null, "", `#${target}`);
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderHomePreviews() {
  const newsBox = document.getElementById("home-news-preview");
  const storiesBox = document.getElementById("home-stories-preview");

  if (newsBox) {
    newsBox.innerHTML = "";
    state.dailyUpdates.slice(0, 3).forEach((item) => {
      const row = document.createElement("div");
      row.className = "saved-item-row";
      const isInternal = item.url.startsWith("#");
      row.innerHTML = `
        <div>
          <h4>${escapeHtml(item.title)}</h4>
          <p>${escapeHtml(item.source)} &bull; ${escapeHtml(formatUpdateDate(item.publishedAt))}</p>
        </div>
        <a href="${escapeAttr(item.url)}" ${isInternal ? "" : 'target="_blank" rel="noopener"'} class="btn btn-glass btn-xs">Open</a>
      `;
      newsBox.appendChild(row);
    });
  }

  if (storiesBox) {
    storiesBox.innerHTML = "";
    STORIES.slice(0, 3).forEach((story) => {
      const row = document.createElement("div");
      row.className = "saved-item-row";
      row.innerHTML = `
        <div>
          <h4>${escapeHtml(story.title)}</h4>
          <p>${escapeHtml(story.category)} &bull; ${escapeHtml(story.readTime)}</p>
        </div>
        <button type="button" class="btn btn-glass btn-xs">Read</button>
      `;
      row.querySelector("button").addEventListener("click", () => openArticleModal(story));
      storiesBox.appendChild(row);
    });
  }
}

function wirePageRouter() {
  document.querySelectorAll(".nav-link[data-route], .mobile-nav-link[data-route]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      navigateToPage(link.dataset.route);
    });
  });

  document.querySelectorAll("[data-route-target]").forEach((btn) => {
    btn.addEventListener("click", () => navigateToPage(btn.dataset.routeTarget));
  });

  document.querySelectorAll(".brand").forEach((brand) => {
    brand.addEventListener("click", (e) => {
      e.preventDefault();
      navigateToPage("home");
    });
  });

  window.addEventListener("hashchange", () => {
    const hashPage = window.location.hash.replace(/^#/, "");
    if (VALID_PAGES.includes(hashPage)) {
      navigateToPage(hashPage, false);
    }
  });

  const initialHash = window.location.hash.replace(/^#/, "");
  navigateToPage(VALID_PAGES.includes(initialHash) ? initialHash : "home", false);
}

// ---------------------------------------------------------
// 15. Bootstrap App
// ---------------------------------------------------------
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initStarfield();
  initScrollReveals();
  wireEvents();
  wirePageRouter();

  renderAccountUi();
  renderStories();
  renderHomePreviews();
  startFactRotation();
  loadDailyUpdates();
  loadNasaData();
  startDailyApodWatcher();
  loadRedditSection();
});
