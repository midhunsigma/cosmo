# Cosmo Explorer

A dark-space astronomy and space news homepage featuring NASA's Astronomy Picture of the Day (APOD), curated science stories, community Reddit discussions, rotating space facts, and daily cosmic updates.

## Quick Start

- **Option 1 (Direct):** Open `index.html` in any modern web browser.
- **Option 2 (Local Server):**
  ```bash
  python -m http.server 8080
  ```
  Then open `http://localhost:8080`.

## Configuration (`config.js`)

Open `config.js` and edit the top constants:

```js
const NASA_API_KEY = "DEMO_KEY"; // Paste your NASA API key from https://api.nasa.gov/
const REDDIT_USERNAME = "CosmoExplorer"; // Paste your Reddit username (without u/)
const REDDIT_SUBREDDIT = "CosmoExplorer"; // Target subreddit (falls back to r/space & r/astronomy)
```
