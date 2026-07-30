# 🌌 Elysium 2.0 — College Fest Website

> Futuristic dark-neon React website for a college fest.

---

## 📁 Project Structure

```
elysium2/
├── public/
│   └── index.html              # HTML shell (Google Fonts loaded here)
├── src/
│   ├── index.js                # React entry point
│   ├── index.css               # Global styles, CSS variables, animations
│   ├── App.jsx                 # Root app — Router + layout
│   │
│   ├── data/                   # ✏️  EDIT THESE to update content
│   │   ├── eventsData.js       # All 5 events
│   │   ├── teamData.js         # Team members
│   │   └── sponsorsData.js     # Sponsors by tier
│   │
│   ├── components/             # Reusable UI components
│   │   ├── Navbar.jsx          # Sticky navbar with mobile menu
│   │   ├── Footer.jsx          # Site footer
│   │   ├── SectionHeader.jsx   # Eyebrow + title header
│   │   ├── CardDeck.jsx        # Shuffling card deck (Hero)
│   │   ├── EventCard.jsx       # Single event row (Events page)
│   │   └── TeamMemberCard.jsx  # Team member card
│   │
│   └── pages/                  # One file per route
│       ├── Home.jsx            # / — Hero / Landing
│       ├── Events.jsx          # /events
│       ├── Team.jsx            # /team
│       ├── Sponsors.jsx        # /sponsors
│       └── About.jsx           # /about
│
├── package.json
├── tailwind.config.js
└── README.md
```

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Install Tailwind CSS
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 3. Start development server
```bash
npm start
```

### 4. Build for production
```bash
npm run build
```

---

## ✏️ How to Edit Content

All content lives in `src/data/`. You never need to touch the component files to update text.

### Update Events → `src/data/eventsData.js`
```js
{
  id: 1,
  number: "01",
  label: "Cultural · Performance",
  name: "Requiem",           // ← Event name
  prize: "₹15,000",          // ← Prize amount
  description: "...",        // ← Description text
  tags: ["Music", "Dance"],  // ← Tag pills
  cards: [                   // ← Image stack (emoji + gradient bg)
    { emoji: "🌙", bg: "linear-gradient(...)" },
  ],
  accentColor: "#A663CC",    // ← Button/text accent for this event
  layout: "image-left",      // ← "image-left" or "image-right"
}
```

### Update Team → `src/data/teamData.js`
```js
{
  initials: "AK",
  name: "Arjun Kumar",
  role: "Event Lead",
  avatar: "/images/arjun.jpg",  // ← Add photo path here (null = show initials)
  socials: { linkedin: "https://...", github: "https://..." }
}
```

### Update Sponsors → `src/data/sponsorsData.js`
```js
export const sponsorsData = {
  title:     [{ id: 1, name: "NEXATECH CORP", logo: null }],
  gold:      [...],
  silver:    [...],
  community: [...],
};
// Replace logo: null with logo: "/images/sponsor-logo.png"
```

---

## 🎨 Design Tokens

All colors are CSS variables in `src/index.css`:

```css
:root {
  --purple:      #A663CC;   /* Primary accent */
  --purple-dark: #7B2FBE;
  --cyan:        #00D4FF;   /* Secondary neon */
  --pink:        #FF2D9E;   /* Tertiary neon */
  --bg:          #04020A;   /* Page background */
  --bg2:         #080514;
  --glass:       rgba(166,99,204,0.07);
  --border:      rgba(166,99,204,0.25);
}
```

Change `--purple` to instantly retheme the entire site.

---

## 🔤 Fonts Used

| Font      | Use case               |
|-----------|------------------------|
| Orbitron  | Headings, logo, titles |
| Rajdhani  | Body, nav, buttons     |
| Exo 2     | Taglines, italic text  |

---

## 📦 Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "react-router-dom": "^6.22.0",
  "react-scripts": "5.0.1"
}
```

No animation library needed — all animations are pure CSS.

---

## 🗺️ Routes

| Path        | Page      |
|-------------|-----------|
| `/`         | Home      |
| `/events`   | Events    |
| `/team`     | Team      |
| `/sponsors` | Sponsors  |
| `/about`    | About     |

---

## 💡 Tips

- **Add a real photo**: Put the image in `public/images/` and set `avatar: "/images/yourfile.jpg"` in `teamData.js`
- **Add more events**: Copy any event object in `eventsData.js` and give it a new `id`
- **Change hero animated letters**: In `Home.jsx`, wrap any letters in `<span className="animated-letters">`
- **Countdown timer**: Add `<CountdownTimer date="2025-03-15" />` to `Home.jsx` (component not included but easy to add)
