# Disaster Resource Locator

A fully responsive, offline-first web application designed to help users find nearby emergency resources (shelter, food, medical, contacts) quickly and efficiently, even without an internet connection.

## 📁 Project Folder Structure

```text
disaster-resource-locator/
├── public/
│   ├── sw.js               # Service Worker for offline caching
│   └── vite.svg            # App icon
├── src/
│   ├── assets/             # Static assets like images
│   ├── components/         # Reusable React components
│   │   ├── AddResourceForm.jsx # Form to add a new resource
│   │   ├── ErrorUI.jsx         # Error states and loading skeletons
│   │   ├── FilterPills.jsx     # Category filtering UI
│   │   ├── Header.jsx          # Top navigation and offline banner
│   │   ├── ResourceCard.jsx    # Individual resource item UI
│   │   └── ResourceList.jsx    # Grid mapping of resources
│   ├── hooks/              # Custom React Hooks
│   │   ├── useGeolocation.js   # Interacts with Browser Geolocation API
│   │   └── useResources.js     # Manages fetching from IndexedDB
│   ├── services/           # Service layer
│   │   └── db.js               # IndexedDB setup and transactions
│   ├── App.jsx             # Main Application Shell
│   ├── App.css             # Component-level styles (if any)
│   ├── index.css           # Global Tailwind & Custom Animations
│   └── main.jsx            # Entry point & SW registration
├── index.html              # HTML Shell
├── package.json            # Project dependencies and scripts
├── tailwind.config.js      # Tailwind v4 configuration
└── vite.config.js          # Vite build and plugins configuration
```

## 🚀 Setup Instructions & How to Run Locally

1. **Prerequisites**: Ensure you have [Node.js](https://nodejs.org/) installed on your machine.
2. **Clone/Download**: Clone the repository or navigate to the project directory.
3. **Install Dependencies**:
   ```bash
   npm install
   ```
4. **Run Development Server**:
   ```bash
   npm run dev
   ```
5. **Open in Browser**: The terminal will show a local URL (e.g., `http://localhost:5173`). Open it in your web browser.

## 📱 Responsive Strategy

The application employs a **Mobile-First Design** approach using Tailwind CSS.
1. **Grid Layout**: The resource list uses responsive grids (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`), scaling appropriately from mobile to desktop.
2. **Navigation & Filters**: A scrollable horizontal timeline is used for filters on mobile to prevent squishing, while desktop centers them elegantly.
3. **Typography and Spacing**: We use Tailwind's responsive prefixes (like `md:px-6`, `lg:p-8`) to maintain breathing room regardless of screen size.
4. **Modals & Drawers**: The `AddResourceForm` and Resource Detail panels act as bottom-sheet overlays on mobile (`rounded-t-3xl h-[90vh]`) and transform into center modals or side-panels on desktop.

## ✨ Animation Implementation

Animations are crafted using a combination of **CSS Keyframes** (in `index.css`), **Tailwind Utility Classes**, and **React State-based Renders**.
- **Page Load & Staggered Reveal**: The `ResourceList` utilizes a `.animate-slide-up` CSS animation with dynamic `animationDelay: ${index * 50}ms` to create a beautiful staggering effect as cards load.
- **Micro-Interactions**: Hover states on cards employ Tailwind's `hover:-translate-y-1` and `hover:shadow-lg` properties, ensuring physical responsiveness without external libraries.
- **Skeleton Shimmer**: While waiting for Geolocation/IndexedDB, a custom shimmer animation (`animate-pulse`) acts as a placeholder to reduce perceived layout shifting.
- **Ripple & Transforms**: The Floating Action Button (FAB) and filter pills employ active tap states (`active:scale-95`) giving tactile feedback mimicking native apps.

## 🛠️ Offline-First Implementation

1. **Service Worker (`sw.js`)**: Caches initial HTML shell, styles, and scripts during the `install` phase. On `fetch`, it returns cached assets first, ensuring instantaneous loading, while silently updating the cache in the background.
2. **IndexedDB (`db.js`)**: Acts as the local system of record. High-availability resources are stored entirely client-side. Adding a resource works completely offline, and data persists across browser sessions.

## 🔮 Future Enhancements

1. **Map Integration**: Introduce a map view using Leaflet.js or Mapbox to visualize resource clusters.
2. **Background Sync**: Sync newly added offline resources to a cloud backend (e.g., Firebase or Supabase) once an internet connection is restored using the Background Sync API.
3. **Crowdsourced Upvoting / Validation**: Allow verified users to confirm resource availability in real-time.
4. **Push Notifications**: Notify users when new critical emergency resources appear within their radius.
