# Paul Design Builders — Native-Style Mobile Web Experience

A production-quality web application built with **React 18 + Vite (TypeScript)** that looks, feels, and operates like a native mobile app for **Paul Design Builders**, an architectural design, custom home building, and luxury renovation firm serving Chicagoland and its suburbs (Hinsdale, Oak Park, Naperville, Glencoe, Highland Park, Glen Ellyn, Winnetka, Lake Forest, Western Springs).

---

## 🏛️ Project Goals & UX Philosophy

1. **Primary Goal:** Generate qualified inquiries for free exploratory consultations and construction estimates.
2. **Secondary Goal:** Build enduring trust and brand prestige through high-resolution project photography, architectural process transparency, genuine customer reviews, and verified craftsmanship differentiators.
3. **Restraint & Integrity:** 
   - Strict adherence to real brand scope — no extraneous task managers, client portals, or fictional tools.
   - Zero invented facts: owner placeholders are clearly flagged (`// TODO(owner): confirm`), team profiles show honest "profiles coming soon" states until approved by the owner, and consultation forms honestly report when a submission endpoint has not yet been configured rather than showing deceptive success alerts.

---

## 🎨 Visual Design & Brand Language

Adapted directly from Google Stitch exports in `stitch_paul_design_builders_app_ui/warm_heritage_craftsmanship/`:
- **Core Brand Green:** `#3F6B5A` (muted sage/deep forest accent)
- **Secondary Architectural Timber:** `#7B5733` & `#A47C55` (warm walnut/oak)
- **Backgrounds:** Honed limestone and warm off-white gradients (`#F8F9FF` to `#F4F1EA`)
- **Text & Structure:** Deep charcoal navy (`#131c28`) for high-contrast legibility
- **Typography:**
  - **Headings & Display:** `Playfair Display` (serif, architectural heritage)
  - **Body, Metrics & Controls:** `Plus Jakarta Sans` (humanist sans-serif)
- **Elevation & Geometry:** Cards with `16px` border-radius and soft shadows (`--shadow-md`), pill-shaped filter chips, `14px` radius buttons, and translucent frosted glass header elements (`backdrop-filter: blur(12px)`).

---

## 📱 Device Frame & Responsive Viewports

The application dynamically adapts to screen viewports without user-agent sniffing:

| Viewport | Mode | Description |
| :--- | :--- | :--- |
| **Desktop / Laptop** (`>= 1024px`) | **Framed Redmi 12 5G** | Mockup rendered at `393 x 895` logical px. Includes slim outer bezels, centered punch-hole camera, right-side power & volume buttons, live Android status bar, and bottom gesture pill. Uses `useFrameScale` to auto-scale dynamically so the entire device is visible without outer page scrollbars on 1366x768, 1440x900, 1920x1080, and ultrawide displays. |
| **Tablet** (`600px - 1023px`) | **Centered Slate** | Frame and bezels are removed; the app renders centered in a `max-width: 560px` container on the same calm light-stone background. |
| **Mobile** (`< 600px`) | **Full Screen Native** | True full-screen 100dvh layout with zero outer margins, fully respecting CSS `env(safe-area-inset-top)` and `env(safe-area-inset-bottom)`. |

### Strict Containment Rules
- Screen root elements use `overflow: hidden; isolation: isolate; contain: layout paint;`.
- Never uses `100vw`, `100vh`, or `position: fixed` relative to window. All modal sheets, lightboxes, action drawers, and toasts use `position: absolute` constrained inside the device screen container.
- Vertical scrolling is isolated to each screen's content area with hidden scrollbars while maintaining full touch, trackpad, and mouse-wheel momentum.

---

## 🧱 React-Native-Like Component Layer (`src/components/rn/`)

Thin, accessible web wrappers that mimic the standard React Native API:
- **`View`**: `display: flex; flex-direction: column; min-width: 0; box-sizing: border-box`.
- **`Text`**: Typography wrapper with `numberOfLines` support (-webkit-line-clamp).
- **`Pressable`**: Interactive touch target with active opacity/pressed feedback and keyboard accessibility (`role="button"`, `tabIndex={0}`).
- **`ScrollView`**: Fluid vertical/horizontal scrolling container with momentum support.
- **`FlatList`**: List renderer with item keys and separators.
- **`Image`**: Progressive image loader with fallback SVG placeholders and `object-fit` mapping.
- **`TextInput`**: Accessible form input mapping React Native keyboard and placeholder props.
- **`SafeAreaView`**: Container padding aware of `--safe-top` and `--safe-bottom`.
- **`StatusBar`**: Internal status bar configuration component.
- **`ActivityIndicator`**: Accessible SVG spinner.
- **`StyleSheet.create`**: Utility for typed React CSSProperties object structures.

---

## 📂 Architecture & Directory Structure

```text
PaulDesignBuilder/
├── public/
│   ├── favicon.svg             # Monogram compass brand mark
│   ├── robots.txt              # Search engine crawler permissions
│   └── sitemap.xml             # Complete XML sitemap of all public routes
├── src/
│   ├── app/
│   │   ├── AppShell.tsx        # Responsive device wrapper, viewport manager & containment shell
│   │   ├── DeviceFrame.tsx     # Redmi 12 5G hardware chassis, punch hole & buttons
│   │   ├── GestureBar.tsx      # Android navigation bar pill
│   │   ├── QuickActionsSheet.tsx # Consultation & emergency contact bottom drawer
│   │   ├── Router.tsx          # React Router v6 definitions with lazy loading & slide transitions
│   │   └── StatusBar.tsx       # Live status bar (real-time clock, Wi-Fi, 5G signal, battery)
│   ├── components/
│   │   ├── rn/                 # React-Native-like component layer
│   │   └── ui/                 # Reusable domain components (Card, TabBar, BeforeAfterSlider, etc.)
│   ├── config/
│   │   ├── brand.ts            # Single editable data layer for company information
│   │   ├── device.ts           # Redmi 12 5G dimensions, bezel thicknesses, radii
│   │   └── theme.ts            # JavaScript export of color tokens and styles
│   ├── data/                   # Content layer for all services, projects, FAQs, process, etc.
│   │   ├── differentiators.ts  # 6 core craftsmanship pillars with icons & metrics
│   │   ├── faqs.ts             # Categorized FAQ questions and answers
│   │   ├── process.ts          # 5-step architectural design & build journey
│   │   ├── projects.ts         # 9 portfolio projects with specs, gallery, and before/after
│   │   ├── services.ts         # 5 active services + disabled Real Estate service
│   │   ├── team.ts             # Leadership guild with placeholder tags
│   │   ├── testimonials.ts     # Client testimonials with verified suburb tags
│   │   └── videos.ts           # Video showcase cards with duration and tags
│   ├── hooks/
│   │   ├── useDisclosure.ts    # Modal and drawer state management
│   │   ├── useDocumentHead.ts  # SEO, Open Graph, and JSON-LD LocalBusiness injection
│   │   ├── useFrameScale.ts    # ResizeObserver math for fitting frame to window
│   │   └── useViewportMode.ts  # Breakpoint detector (desktop / tablet / mobile)
│   ├── screens/
│   │   ├── AboutScreen.tsx     # Company story, heritage, team, differentiators
│   │   ├── ContactScreen.tsx   # Consultation inquiry form with honest validation
│   │   ├── FaqsScreen.tsx      # Filterable & searchable FAQ accordion
│   │   ├── HomeScreen.tsx      # Primary native dashboard with modules 2 through 14
│   │   ├── MoreScreen.tsx      # Extended utility links, service areas, contact sheet
│   │   ├── NotFoundScreen.tsx  # Architectural 404 with quick return actions
│   │   ├── PortfolioScreen.tsx # Filterable gallery, before/after showcase, search
│   │   ├── ProjectDetailScreen.tsx # High-res gallery, specs, 3D walkthrough, before/after
│   │   ├── ServiceDetailScreen.tsx # Reusable service template with FAQs & related projects
│   │   ├── ServicesScreen.tsx  # Comprehensive services index
│   │   └── WelcomeScreen.tsx   # Immersive splash onboarding screen
│   ├── styles/
│   │   ├── global.css          # Reset, scrollbar suppression, focus rings
│   │   └── tokens.css          # CSS variables for colors, typography, radii, shadows
│   ├── App.tsx                 # App root with ThemeProvider & BrowserRouter
│   └── main.tsx                # React 18 DOM entry point
├── index.html                  # HTML5 shell with Google Fonts & meta headers
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 🧭 Routes & Navigation Hierarchy

- `/welcome` — Splash screen with brand presentation, "Get Started", and "Request a Consultation".
- `/` — Home dashboard (Hero, Services, Differentiators, 5-Step Process, Portfolio Preview, Video/Testimonial preview, FAQs, Consultation CTA).
- `/about` — Heritage, company history, craftsmanship standards, and team.
- `/services` — Services index.
- `/services/:slug` — Reusable Service Detail screen for:
  - `architectural-services`
  - `construction-consulting`
  - `custom-built-homes`
  - `home-renovations`
  - `home-remodeling`
  - *(Note: `real-estate-services` is set to `enabled: false` and cleanly excluded).*
- `/portfolio` — Portfolio gallery with category chips and search.
- `/portfolio/:projectSlug` — Project detail with specifications, photo gallery, before/after slider, and 3D walkthrough links.
- `/contact` — Consultation request form, service area breakdown, and office hours.
- `/faqs` — Comprehensive searchable FAQs.
- `/more` — Auxiliary navigation sheet for quick access to studio details.
- `*` — Friendly architectural 404 page with return-home action.

---

## 🛠️ Owner-Confirmation Placeholders (`// TODO(owner): confirm`)

All values requiring final verification by Paul Design Builders are centralized in `src/config/brand.ts`, `src/data/team.ts`, `src/data/videos.ts`, and `src/data/testimonials.ts`:

1. **Office Phone:** `brandConfig.phone` (`(312) 555-0198`) & `phoneRaw` (`3125550198`) — confirm official office telephone line.
2. **Official Email:** `brandConfig.email` (`studio@pauldesignbuilders.com`) — confirm inbound lead mailbox.
3. **Physical Address / Studio Location:** `brandConfig.address` — confirm public studio address for appointments.
4. **Google Maps URL:** `brandConfig.mapUrl` — confirm Google Maps place link if clients visit the studio.
5. **Canonical Domain:** `brandConfig.siteUrl` (`https://pauldesignbuilders.com`) — confirm production domain name.
6. **Social Media Profiles:** `brandConfig.socialLinks` — add official Houzz, Instagram, or LinkedIn profiles.
7. **External Review URL:** `brandConfig.reviewProfileUrl` — link Google Business Profile or Houzz profile.
8. **Consultation Webhook / API Endpoint:** `brandConfig.form.endpoint` — when ready, set to Formspree, Zapier, or backend API URL. If empty, the contact form gracefully informs clients to call or email directly.
9. **Team Roster:** `src/data/team.ts` — kept empty (`[]`), cleanly rendering the neutral "Team profiles coming soon" card without any invented names.
10. **Video Showcase (Module 11):** `src/data/videos.ts` — kept empty (`[]`), so the video module is omitted until real architectural films are provided.
11. **Client Testimonials (Module 12):** `src/data/testimonials.ts` — kept empty (`[]`), so the testimonials module is omitted until approved client reviews are provided.
12. **Real Estate Services:** Kept disabled (`enabled: false`) in `src/data/services.ts` until license verification is provided.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm 9.x or higher

### Development Server
```bash
npm install
npm run dev
```
Navigate to `http://localhost:5173` in your browser.

### Production Build
```bash
npm run build
```
Compiles TypeScript with strict type checking and produces an optimized production bundle in the `dist/` directory.

### Preview Production Build
```bash
npm run preview
```
Serves the generated `dist/` bundle locally to inspect production performance.
