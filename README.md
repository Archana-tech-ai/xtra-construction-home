# XTRA Construction — Home Page UI Clone (Next.js & React)

A responsive, high-fidelity recreation of the **XtraTheme Construction 2** Home page (`https://xtratheme.com/elementor/construction-2/`) built with **Next.js (App Router)**, **React**, **TypeScript**, **Tailwind CSS**, and **Framer Motion**.

---

## Project Overview

This project faithfully recreates the complete vertical flow of the reference Home page—from the top utility bar through the hero slider, interactive 3D flip boxes, company overview, overlapping service cards, consultation CTA banner, construction process timeline, 8-item portfolio showcase, quote request form, client testimonial carousel, overlapping partner logos strip, and footer.

All **30 original visual assets** are bundled locally in `public/images/` for fast, reliable loading with zero broken external hotlinks.

### Included Sections & Features
- **Top Utility Bar & Navigation Header** — Phone link, social icons, logo, multi-level `Pages` hover dropdown, sticky scroll header, fullscreen Search Overlay modal, and responsive mobile drawer menu.
- **2-Slide Hero Slider** — Skewed diagonal gold accent stripes extending behind the header, worker cutout graphic, animated headlines, prev/next arrows, pagination dots, and an interactive **YouTube Video Modal** (`Watch video / Why choose us?`).
- **Features at a Glance** — Dark navy backdrop with **3 interactive 3D flip cards** (`Building Engineering`, `Safety First`, `Road Construction`) working on hover (desktop) and tap (mobile).
- **About Our Company** — Asymmetric 50/50 split with tilted photo, offset gold block, oversized `ABOUT` watermark, and 2×2 checkmark grid.
- **Our Construction Services & CTA Banner** — 3 overlapping white service cards with hover bob & full gold inversion, followed by the consultation banner.
- **Process of Construction** — Left blueprint photo & `HOW?` watermark paired with a dark navy 3-step panel (`01 Agency / Bidding`, `02 Construction`, `03 Project Execution`) with interactive hover inversions.
- **Our Latest Projects** — 4×2 responsive square portfolio grid with gold hover overlays and an interactive **Project Lightbox Modal** (with keyboard arrow navigation and project metadata).
- **Request a Free and Fair Quote** — Dark navy intro paired with an overlapping gold form card backed by a live Next.js Route Handler (`POST /api/quote`) with validation, loading state, and confirmation reference ID.
- **Testimonials & Client Logos** — Animated 3-slide customer testimonial carousel with offset gold shadow avatars and pagination dots, followed by an overlapping 5-logo gold partner strip.
- **Footer & Back-to-Top** — Centered dark footer with logo, description, gold social buttons, bottom copyright bar, and smooth scroll-to-top button.

---

## Technology Used

- **Framework:** Next.js `16.5.3` (App Router)
- **UI Library:** React `19.3.1`
- **Language:** TypeScript `5`
- **Styling:** Tailwind CSS `4.3.3`
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Fonts:** `Poppins` and `Roboto` (loaded via `next/font/google`)

---

## Dependencies

### Production Dependencies
| Package | Purpose |
| :--- | :--- |
| `next` | React framework, routing, API routes, production bundling |
| `react` / `react-dom` | Component rendering |
| `framer-motion` | Hero transitions, scroll-reveal animations, testimonial carousel transitions |
| `lucide-react` | Crisp UI icons (phone, search, arrows, close, check, menu, play) |

### Development Dependencies
- `typescript`, `@types/node`, `@types/react`, `@types/react-dom`
- `tailwindcss`, `@tailwindcss/turbopack`
- `eslint`, `eslint-config-next`

---

## Installation Instructions

1. **Clone the repository**
   ```bash
   git clone <YOUR_GITHUB_REPO_URL>
   cd xtra-construction-home
   ```
2. **Install dependencies**
   ```bash
   npm install
   ```
3. *(Optional)* **Copy environment variables**
   ```bash
   cp .env.example .env.local
   ```

---

## Available Commands

| Action | Command |
| :--- | :--- |
| **Development server** (`http://localhost:3000`) | `npm run dev` |
| **Production build** | `npm run build` |
| **Start production server** | `npm run start` |
| **Lint codebase** | `npm run lint` |

---

## Deployment Instructions

### Option A: Deploy to Vercel (Recommended)
1. Push this project to a GitHub repository.
2. Go to [vercel.com](https://vercel.com), click **Add New → Project**, and import your repository.
3. Keep the default detected settings (**Next.js**, build command `npm run build`).
4. Click **Deploy** to receive your live HTTPS URL.

### Option B: Deploy to Netlify
1. Push this project to a GitHub repository.
2. Go to [app.netlify.com](https://app.netlify.com) and select **Add new site → Import an existing project**.
3. Select your GitHub repo and use:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next` (handled automatically by the Netlify Next.js runtime)
4. Click **Deploy site**.

---

## Environment Configuration Details

No mandatory API keys or database credentials are required to run or deploy this application. Optional variables documented in `.env.example`:

| Variable | Required | Default | Description |
| :--- | :---: | :--- | :--- |
| `NEXT_PUBLIC_SITE_URL` | No | `http://localhost:3000` | Public site URL used for absolute links/metadata if configured |
| `QUOTE_WEBHOOK_URL` | No | *(empty)* | Placeholder for forwarding `POST /api/quote` payloads to a CRM or email webhook |

---

## Brief API Documentation

The quote request form submits to a built-in Next.js Route Handler:

### `GET /api/quote`
Returns endpoint metadata and health status.

**Response (`200 OK`):**
```json
{
  "endpoint": "/api/quote",
  "method": "POST",
  "requiredFields": ["name", "email"],
  "optionalFields": ["subject", "department", "message"],
  "status": "operational"
}
```

### `POST /api/quote`
Validates and accepts quote requests submitted from the Home page form.

**Request Body (`application/json`):**
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "subject": "Office Renovation",
  "department": "Business Department",
  "message": "Looking for an estimate for a 5,000 sq ft build."
}
```

**Success Response (`201 Created`):**
```json
{
  "success": true,
  "referenceId": "XTRA-M5K9A1",
  "message": "Thank you, Jane Smith! Your quote request (XTRA-M5K9A1) has been received by our Business Department. We will contact you shortly."
}
```

**Validation Error Response (`400 Bad Request`):**
```json
{
  "success": false,
  "message": "Please fix the highlighted fields and try again.",
  "errors": {
    "name": "Your name is required.",
    "email": "Please enter a valid email address."
  }
}
```

---

## Assumptions

- **Single-page scope:** Per assignment requirements, only the **Home / First page** is implemented. Navigation links (`About`, `Services`, `FAQ`, `Blog`, `Pages`, `Contact`) smooth-scroll to corresponding sections on the Home page.
- **Demo chrome omitted:** The external Envato Market promo bar and floating ThemeForest theme switcher sidebar visible on the live preview domain were intentionally omitted because they are marketplace wrappers rather than part of the construction website design.
- **Typography:** The reference site declares `Poppins` and `Roboto` in CSS (with missing network font imports in its cached demo preview). This implementation properly loads `Poppins` and `Roboto` via `next/font/google` for clean, crisp rendering.
- **Copy cleanup:** Minor typos in the reference dropdown (`Departemant`) were normalized to `Department`. All visible section headlines, services, project names, and testimonials match the reference closely.

---

## Known Limitations

- **Mock quote submission persistence:** `POST /api/quote` validates inputs and logs requests server-side returning a generated reference ID, rather than persisting to a database or sending live emails via SMTP.
- **Placeholder links:** Footer social links and `Privacy Policy` link act as placeholder links (`#` or generic social domains) since no inner pages were required.
- **External YouTube embed:** The hero video modal embeds YouTube video `FyS_zcvmUr4`, which requires internet access in the visitor's browser to play.
- **Reference brand media:** Images in `public/images/` were sourced from the provided reference theme demo for faithful UI evaluation purposes.
