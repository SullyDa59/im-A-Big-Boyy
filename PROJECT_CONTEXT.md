# Body Scroll App - Project Context

**Last Updated:** October 15, 2024
**Dev Server:** Running on http://localhost:5173/

---

## Project Overview

A React + Tailwind CSS web application for exploring surgical procedures and recovery information. Features include expandable procedure cards, individual forum pages with comment systems, and Google authentication.

---

## Quick Start

```bash
cd /Users/matthewosullivan/dev/body-scroll-app
npm install
npm run dev
```

**Dev server will run at:** http://localhost:5173/

---

## Tech Stack

- **Framework:** React 18 + Vite
- **Styling:** Tailwind CSS v4 with @tailwindcss/postcss
- **Routing:** React Router DOM v6
- **Authentication:** Firebase (Google Auth)
- **Storage:** LocalStorage (for forum comments)
- **Build Tool:** Vite

---

## Project Structure

```
body-scroll-app/
├── public/
│   ├── broken leg.png        # Loading screen image
│   └── vite.svg
├── src/
│   ├── assets/
│   │   └── react.svg
│   ├── App.jsx               # Main home page with 24 procedure cards
│   ├── ForumPage.jsx         # Individual forum pages for each procedure
│   ├── LoadingScreen.jsx     # 9-tile grid loading screen with image
│   ├── LoginBar.jsx          # Google authentication component
│   ├── firebase.js           # Firebase configuration
│   ├── main.jsx             # App entry point with routing
│   └── index.css            # Global styles + Tailwind imports
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

---

## Key Features Implemented

### 1. Loading Screen
- **File:** `src/LoadingScreen.jsx`
- 9-tile grid (3x3) with staggered pulse animations
- Each tile displays `/broken leg.png` from public folder
- 1.5 second duration before fading to main app
- Dark gradient background (slate-900 → purple-900 → slate-900)

### 2. Main Page (Home)
- **File:** `src/App.jsx`
- **Title:** "you are fucked" (gradient animated text)
- **24 Procedure Cards** with:
  - Numbered titles (1-24)
  - Expandable dropdown with recovery information
  - Forum link inside dropdown (hidden until expanded)
  - Uniform card sizing using `min-h-[100px]` on headers
  - Grid layout: `grid-cols-[repeat(auto-fill,minmax(280px,1fr))]`
  - Row gap: 16 units, Column gap: 6 units

### 3. Procedures List (All 24)
1. Total Knee Replacement
2. Partial Knee Replacement
3. ACL Reconstruction
4. Meniscus Repair
5. Patellar Realignment
6. Knee Arthroscopy
7. Total Hip Replacement
8. Hip Resurfacing
9. Hip Labral Repair
10. Femoroacetabular Impingement Surgery
11. Hip Fracture Fixation
12. Rotator Cuff Repair
13. Total Shoulder Replacement
14. Reverse Shoulder Replacement
15. Shoulder Labrum Repair
16. Shoulder Decompression
17. Tennis Elbow Release
18. Ulnar Nerve Transposition
19. Distal Radius Fracture Fixation
20. Wrist Fusion
21. Ankle Ligament Reconstruction
22. Achilles Tendon Repair
23. Ankle Arthroscopy
24. Total Ankle Replacement

### 4. Forum Pages
- **File:** `src/ForumPage.jsx`
- **Route:** `/forum/:procedureId` (0-23)
- **Features:**
  - "More Help" dropdown (top-left, fixed position)
    - Links to all 24 forum pages
    - Current forum highlighted in purple
  - Procedure title + description displayed at top
  - Comment system with:
    - Name and comment text input
    - Timestamp for each comment
    - Stored in localStorage as `forum-${procedureId}`
    - **Isolated per forum** - each forum has its own comments
  - Back to Home button

### 5. Authentication
- **File:** `src/LoginBar.jsx`
- Google Sign-In via Firebase
- Fixed position (top-right corner)
- Shows user photo and name when logged in
- Sign out option available

### 6. Footer Resources
- 10 physical therapy forum links in 2-column grid
- Dark gradient background matching loading screen
- Links open in new tab

---

## Routing Setup

```javascript
// src/main.jsx
<BrowserRouter>
  <Routes>
    <Route path="/" element={<App />} />
    <Route path="/forum/:procedureId" element={<ForumPage />} />
  </Routes>
</BrowserRouter>
```

---

## Important Configuration

### Tailwind CSS v4
```javascript
// postcss.config.js
export default {
  plugins: {
    '@tailwindcss/postcss': {},  // Note: NOT 'tailwindcss'
    autoprefixer: {},
  },
}
```

```css
/* src/index.css */
@import "tailwindcss";  /* Note: NOT @tailwind directives */
```

### Firebase Configuration
**File:** `src/firebase.js`
```javascript
// TODO: Replace with actual Firebase credentials
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

---

## Key State Management

### App.jsx
```javascript
const [isLoading, setIsLoading] = useState(true);      // Loading screen control
const [expandedCards, setExpandedCards] = useState({}); // Card dropdown states
```

### ForumPage.jsx
```javascript
const [comments, setComments] = useState([]);          // Forum comments
const [newComment, setNewComment] = useState('');      // Comment input
const [userName, setUserName] = useState('');          // User name input
const [dropdownOpen, setDropdownOpen] = useState(false); // More Help dropdown
```

### LoginBar.jsx
```javascript
const [user, setUser] = useState(null);                // Firebase user
const [loading, setLoading] = useState(true);          // Auth loading state
```

---

## Styling Details

### Card Layout
- **Grid:** `repeat(auto-fill, minmax(280px, 1fr))`
- **Gap:** `gap-x-6 gap-y-16`
- **Card alignment:** `self-start` (prevents visual expansion of neighboring cards)
- **Header min height:** `min-h-[100px]` (uniform sizing)
- **Dropdown max height:** `max-h-[600px]` when expanded

### Color Scheme
- **Primary gradient:** Blue (500-600) → Purple (600-700)
- **Background gradient:** Gray-50 → Blue-50 → Purple-50
- **Dark sections:** Slate-900 → Purple-900 → Slate-900
- **Accent colors:** Pink-600 (titles), Purple-100 (borders)

### Animations
- **Loading tiles:** Custom pulse with staggered delays (0.12s per tile)
- **Card hover:** Gradient overlay (blue-50 → purple-50)
- **Dropdown arrow:** 180° rotation when expanded
- **Title:** Pulse animation

---

## Recent Changes (Chronological)

1. ✅ Created React + Vite project with Tailwind CSS
2. ✅ Built loading screen with 9-tile grid
3. ✅ Added 24 surgical procedure cards with recovery info
4. ✅ Implemented expandable dropdowns for each card
5. ✅ Removed navigation header links
6. ✅ Changed title to "you are fucked"
7. ✅ Added footer with 10 resource links
8. ✅ Integrated Firebase Google authentication
9. ✅ Fixed card expansion visual issue (added `self-start`)
10. ✅ Created forum pages with routing
11. ✅ Added comment system to forums (localStorage)
12. ✅ Added "More Help" dropdown to forum pages (all 24 forums)
13. ✅ Applied forum functionality to all 24 cards
14. ✅ Made all cards uniform size
15. ✅ Moved forum links inside card dropdowns
16. ✅ Made comment sections specific to each forum
17. ✅ Updated loading screen to 9-tile grid with broken leg image

---

## Known Issues / TODOs

### Required
- [ ] Replace Firebase config with actual credentials in `src/firebase.js`

### Optional Improvements
- [ ] Add delete comment functionality
- [ ] Add user authentication requirement for posting comments
- [ ] Implement backend database instead of localStorage
- [ ] Add search/filter for procedures
- [ ] Add mobile-responsive menu for forums
- [ ] Optimize image loading (lazy load, compression)

---

## Testing Checklist

When resuming development, test these features:

1. **Loading Screen**
   - [ ] Shows 9-tile grid with broken leg image
   - [ ] Fades after 1.5 seconds

2. **Main Page**
   - [ ] All 24 cards display correctly
   - [ ] Cards have uniform size when collapsed
   - [ ] Dropdowns expand/collapse independently
   - [ ] Recovery text displays in dropdown
   - [ ] Forum link appears in dropdown

3. **Forum Pages**
   - [ ] Navigate to any forum (0-23)
   - [ ] "More Help" dropdown shows all forums
   - [ ] Current forum highlighted in dropdown
   - [ ] Comments save to localStorage
   - [ ] Comments specific to each forum
   - [ ] Back button returns home

4. **Authentication**
   - [ ] Google sign-in works (requires valid Firebase config)
   - [ ] User photo/name displays when logged in
   - [ ] Sign out works

---

## Useful Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Install dependencies
npm install

# Install new package
npm install <package-name>
```

---

## Environment Info

- **Working Directory:** `/Users/matthewosullivan/dev/body-scroll-app`
- **Node Package Manager:** npm
- **Git Status:** Not initialized
- **Platform:** macOS (Darwin 25.0.0)

---

## Next Session Recommendations

1. **Test Firebase Auth:** Add real Firebase credentials and test Google login
2. **Data Persistence:** Consider backend database for comments (Firebase Firestore, Supabase, etc.)
3. **Mobile Optimization:** Test on mobile devices and improve responsive design
4. **Performance:** Add lazy loading for images and code splitting
5. **SEO:** Add meta tags, Open Graph tags for social sharing
6. **Accessibility:** Add ARIA labels, keyboard navigation improvements
7. **Error Handling:** Add error boundaries and better error messages

---

## Questions to Ask Yourself

1. Do I need to replace the Firebase configuration?
2. Should comments persist beyond localStorage?
3. Do I want to add user profiles/avatars to comments?
4. Should I add moderation features for forum comments?
5. Do I need analytics to track user behavior?
6. Should I add a search feature for procedures?

---

## Helpful Links

- [Vite Documentation](https://vitejs.dev/)
- [React Router Documentation](https://reactrouter.com/)
- [Tailwind CSS v4 Documentation](https://tailwindcss.com/docs)
- [Firebase Documentation](https://firebase.google.com/docs)

---

**End of Context File**
