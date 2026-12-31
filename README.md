<div align="center">

<img src="icons/icon-192.png" alt="Hoyocodes Logo" width="96" height="96" />

# Hoyocodes !

**A fast, privacy-first Progressive Web App (PWA) for active HoYoverse redemption codes and daily check-in tracking.**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](License)
[![PWA Ready](https://img.shields.io/badge/PWA-Installable-0066cc?style=flat-square&logo=pwa&logoColor=white)](manifest.json)
[![Built With](https://img.shields.io/badge/Built%20with-HTML%20%7C%20CSS%20%7C%20JS-f7df1e?style=flat-square&logo=javascript&logoColor=black)](#how-it-works)
[![API](https://img.shields.io/badge/Codes%20API-Ennead-16a34a?style=flat-square)](https://api.ennead.cc/)

[🌐 **Live Site**](https://heartlog.github.io/Hoyocodes/) · [🧪 **Beta**](https://heartlog.github.io/Hoyocodes/beta) · [💿 **Legacy**](https://heartlog.github.io/Hoyocodes/legacy) · [⭐ **Star on GitHub**](https://github.com/heartlog/Hoyocodes)

</div>

---

## Preview

<p align="center">
  <img width="1129" height="787" alt="Hoyocodes Desktop Preview" src="https://github.com/user-attachments/assets/7d8d24dc-0def-4fe4-bf0b-e995416c027f" />
</p>

![Hoyocodes Preview](assets/newscreenshot.jpg)

---

## Supported Games

Codes are fetched concurrently from the [Ennead API](https://api.ennead.cc/) (`https://api.ennead.cc/mihoyo/{slug}/codes`), displaying **active codes only**.

| Game | Currency | API Slug | Redemption | Daily Check-In |
| :--- | :--- | :--- | :--- | :--- |
| 🍃 **Genshin Impact** | ![Primogem](assets/primogem.png) Primogem | `genshin` | [Web Redeem](https://genshin.hoyoverse.com/en/gift) | [HoYoLAB Check-In](https://act.hoyolab.com/ys/event/signin-sea-v3/index.html?act_id=e20210225193148) |
| 🚆 **Honkai: Star Rail** | ![Stellar Jade](assets/stellarjade.png) Stellar Jade | `starrail` | [Web Redeem](https://hsr.hoyoverse.com/gift) | [HoYoLAB Check-In](https://act.hoyolab.com/bbs/event/signin/hkrpg/index.html?act_id=e202303301540311) |
| 📺 **Zenless Zone Zero** | ![Polychrome](assets/polychrome.png) Polychrome | `zenless` | [Web Redeem](https://zenless.hoyoverse.com/redemption) | [HoYoLAB Check-In](https://act.hoyolab.com/bbs/event/signin/zzz/e202406031448091.html?act_id=e202406031448091) |
| ☄️ **Honkai Impact 3rd** | ![Crystal](assets/crystal.png) Crystal | `honkai` | In-game (copy) | [HoYoLAB Check-In](https://act.hoyolab.com/bbs/event/signin-bh3/index.html?act_id=e202110291205111) |
| ⚖️ **Tears of Themis** | ![S-Chip](assets/schip.png) S-Chip | `themis` | [Web Redeem](https://tot.hoyoverse.com/gift/) | [HoYoLAB Check-In](https://act.hoyolab.com/bbs/event/signin/nxx/index.html?act_id=e202202281857121) |
| 🌱 **Petit Planet** | ![Lucasprout](assets/lucasprout.png) Lucasprout | `petitplanet` | [Web Redeem](https://planet.hoyoverse.com/en-us/redeem) | [HoYoLAB Check-In](https://act.hoyolab.com/planet/mx-community/signin/index.html#/pages/index?act_id=e202611201450041&biz=planet) |

---

## Features

### Liquid Glass UI & Themes
- **Liquid Glass UI:** Frosted translucent surfaces, specular rim highlights, subtle diagonal sheen, and gently drifting ambient light orbs (automatically paused when `prefers-reduced-motion` is enabled).
- **Toggleable Glass Effect:** Prefer crisp solid cards? Turn **Enable Liquid Glass UI** off anytime inside **Game Preferences**.
- **3 Themes:** Switch seamlessly between **Light**, **Dark**, and **AMOLED** modes.
- **Adaptive Game Palettes:** Accent colors and ambient glows dynamically shift to match the active game tab (Genshin Blue, Star Rail Pink, ZZZ Violet, HI3 Orange, ToT Gold, Petit Planet Green).
- **Clean Code Cards:** Monospace code strings, **Active** / **Redeemed** status pills, currency icons, and dedicated **Copy** / **Redeem** buttons.

### Daily Check-In Tracker
- **Official Check-In Links:** Direct one-click links to HoYoLAB's official check-in pages for all 6 games, including Petit Planet.
- **Live Reset Countdown:** Automatically tracks daily completion and resets at **HoYoLAB's server reset time (`00:00 UTC+8`)**.
- **Progress Everywhere:** Compact header badge (`0/6` / `✓`), hero progress card, and per-game header shortcut.
- **Hide What You Don't Need:** Hide individual entries directly from the Daily Check-In modal (with one-click restore), or hide the entire home-screen Daily Check-In box in **Game Preferences**.

### Redemption & Data Management
- **Redemption Tracking:** Clicked codes are automatically marked as redeemed (crossed out & dimmed).
- **Hide Redeemed Codes:** Filter out codes you've already claimed to keep the feed uncluttered.
- **Custom Tab Order & Visibility:** Hide games you don't play and reorder the rest.
- **Export / Import Backup:** Back up and restore all preferences, redeemed codes, check-in state, hidden check-in entries, and UI settings as JSON.
- **No Backend, Full Privacy:** All user data stays in `localStorage` — no accounts, no tracking, and no HoYoLAB cookies ever asked for or stored.
- **Non-Intrusive Support Card:** Dismissible footer card to star the repo or follow on GitHub & HoYoLAB.

---

## Versions

| Version | File | Description |
| :--- | :--- | :--- |
| **Main** | [`index.html`](index.html) | Stable release with Liquid Glass UI, Petit Planet, and Daily Check-In tracker |
| **Beta** | [`beta.html`](beta.html) | Preview build for testing upcoming changes |
| **Legacy** | [`legacy.html`](legacy.html) | Older collapsible layout using the previous API |

---

## How It Works

Hoyocodes is built with **zero frameworks** — just vanilla HTML, CSS, and JavaScript.

1. **Fetching:** On load, the app sends parallel `fetch()` requests to `https://api.ennead.cc/mihoyo/{slug}/codes` for every visible game and renders only `data.active`.
2. **Caching (PWA):** [`sw.js`](sw.js) skips caching API calls, uses **network-first** for HTML navigations so site updates propagate immediately, and serves icons/assets cache-first for fast loads.
3. **Storage:** All state is stored locally in `localStorage`:

| Key | Purpose |
| :--- | :--- |
| `userGamePrefs` | Visible games and custom tab order |
| `clickedCodes` | Codes marked as redeemed |
| `dailyCheckIn` | `{ date, checked }` synced to `00:00 UTC+8` |
| `hiddenCheckIns` | Game IDs hidden from Daily Check-In |
| `hideCheckInBox` | Hides the home-screen Daily Check-In summary box |
| `hideRedeemed` | Hides redeemed code cards |
| `liquidGlassEnabled` | Enables/disables the Liquid Glass UI layer |
| `themePreference` | `light`, `dark`, or `amoled` |
| `activeTab` | Last selected game tab |
| `supportBannerDismissed` | Whether the support card was dismissed |

> **Why doesn't Daily Check-In auto-claim in the browser?**  
> HoYoLAB's check-in endpoints require account session cookies (`ltoken_v2` / `ltuid_v2`) and block browser CORS requests. To keep the app 100% static and safe (never handling your account cookies), Hoyocodes provides direct official links with a local daily tracker.

---

## Project Structure

```text
Hoyocodes/
├── index.html        # Main app (Liquid Glass UI + Daily Check-In)
├── beta.html         # Beta build
├── legacy.html       # Legacy UI build
├── manifest.json     # PWA manifest
├── sw.js             # Service Worker (network-first HTML, asset cache)
├── assets/           # Currency icons & screenshots
│   ├── primogem.png
│   ├── stellarjade.png
│   ├── polychrome.png
│   ├── crystal.png
│   ├── schip.png
│   ├── lucasprout.png
│   └── newscreenshot.jpg
├── icons/            # App icons & favicons
│   ├── icon.png
│   ├── icon2.png
│   ├── icon-192.png
│   └── icon-512.png
├── font/             # Local font files
├── License           # MIT License
└── README.md
```

---

## Local Development

No build step or package manager required.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/heartlog/Hoyocodes.git
   cd Hoyocodes
   ```

2. **Start a local static server:**
   ```bash
   python3 -m http.server 8000
   ```

3. **Open in your browser:**
   ```text
   http://localhost:8000
   ```

> *Note:* Service Worker registration in `index.html` targets `/Hoyocodes/sw.js` for GitHub Pages hosting, so a 404 for `/Hoyocodes/sw.js` in localhost console logs is expected and does not affect the app.

---

## Contributing

Contributions, bug reports, and feature ideas are always welcome!

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m "Add amazing feature"`)
4. Push to your branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## Author & Support

Created and maintained by **heartlog**.

- 🐙 **GitHub:** [@heartlog](https://github.com/heartlog)
- 🌐 **HoYoLAB:** [Follow & Like on HoYoLAB](https://m.hoyolab.com/#/accountCenter/postList?id=449295506)
- ⭐ If Hoyocodes saved you time, consider leaving a star on [GitHub](https://github.com/heartlog/Hoyocodes)!

---

## License

Released under the [MIT License](License).  
© 2026 [heartlog](https://github.com/heartlog)
