<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=12,20,30&height=220&section=header&text=Hamdars&fontSize=72&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=A%20marketplace%20for%20second-hand%20student%20essentials&descSize=18&descAlignY=60" alt="Hamdars" width="100%" />

<a href="https://github.com/USERNAME/hamdars">
  <img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&pause=1200&color=F28C0F&center=true&vCenter=true&width=640&lines=Buy+and+sell+textbooks+on+campus;Snap+photos%2C+pin+a+pickup+spot%2C+done;Built+with+Next.js%2C+Postgres+and+shadcn%2Fui;RTL-first%2C+dark-mode+ready%2C+mobile-friendly" alt="Typing animation" />
</a>

<br />

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Neon-4169E1?style=for-the-badge&logo=postgresql&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

[Features](#-features) · [Tech stack](#-tech-stack) · [Architecture](#-architecture) · [Getting started](#-getting-started) · [Project structure](#-project-structure) · [Security](#-security) · [Roadmap](#-roadmap)

</div>

---

## 📖 About

**Hamdars** (همدرس, "classmate") lets students buy and sell textbooks, lecture notes, engineering tools and dorm essentials with each other. Sellers post a listing with photos and a pickup point on the map, buyers search, save and contact them directly, and deals are made in person on campus.

The interface is **right-to-left first** (Persian, Vazirmatn font) with a polished light and dark theme.

## ✨ Features

<table>
<tr>
<td width="50%" valign="top">

### 🛒 For buyers
- Full-text style search across titles and descriptions
- Category filters, sorting (newest, cheapest, most expensive) and pagination
- Swipeable image gallery with thumbnails
- Pickup location on an interactive map, with a one-click link to Google Maps
- Save listings to favorites
- Report suspicious listings

</td>
<td width="50%" valign="top">

### 🏷️ For sellers
- Create listings with up to 3 photos and live previews
- Pick the pickup spot by clicking on the map
- Edit text, photos and location at any time
- Mark as sold, reactivate or delete
- Profile page with active and sold tabs
- Change display name and password

</td>
</tr>
<tr>
<td width="50%" valign="top">

### 🛡️ For admins
- Report queue grouped by listing, with reasons
- Dismiss reports or remove a listing with its images in one click

</td>
<td width="50%" valign="top">

### 🎨 Experience
- RTL layout, Vazirmatn typeface
- Light and dark themes
- Responsive from phone to desktop
- Sitemap, robots.txt and per-page titles
- Password reset by email

</td>
</tr>
</table>

## 🧰 Tech stack

| Layer | Technology |
|---|---|
| Framework | [Next.js](https://nextjs.org) App Router, Server Components, Server Actions |
| Language | TypeScript |
| UI | Tailwind CSS v4, [shadcn/ui](https://ui.shadcn.com) on Base UI, Lucide icons |
| Database | PostgreSQL on [Neon](https://neon.tech), plain SQL via `pg` |
| Auth | [Better Auth](https://www.better-auth.com) (email and password, database-backed rate limiting) |
| File storage | [Vercel Blob](https://vercel.com/docs/vercel-blob) |
| Maps | [Leaflet](https://leafletjs.com) with OpenStreetMap tiles |
| Validation | [Zod](https://zod.dev) |
| Email | Nodemailer over Gmail SMTP |
| Hosting | [Vercel](https://vercel.com) |

## 🏗 Architecture

```mermaid
flowchart LR
    U([Browser]) --> N[Next.js on Vercel]
    N -->|SQL via pg| DB[(Neon Postgres)]
    N -->|upload and delete| B[(Vercel Blob)]
    N -->|reset links| M[Gmail SMTP]
    U -->|map tiles| OSM[OpenStreetMap]
    U -.->|public image URLs| B
```

### Data model

```mermaid
erDiagram
    USER ||--o{ LISTINGS : posts
    USER ||--o{ FAVORITES : saves
    USER ||--o{ REPORTS : files
    CATEGORIES ||--o{ LISTINGS : groups
    LISTINGS ||--o{ LISTING_IMAGES : has
    LISTINGS ||--o{ FAVORITES : "saved as"
    LISTINGS ||--o{ REPORTS : "reported in"

    LISTINGS {
        int id PK
        text title
        text description
        bigint price
        text contact
        text address
        float lat
        float lng
        timestamptz sold_at
    }
```

## 🚀 Getting started

### Prerequisites

- Node.js (current LTS) and npm
- A PostgreSQL database ([Neon](https://neon.tech) free tier works)
- A public [Vercel Blob](https://vercel.com/docs/vercel-blob) store
- A Gmail account with an [app password](https://support.google.com/accounts/answer/185833) (only for password reset emails)

### 1. Clone and install

```bash
git clone https://github.com/USERNAME/hamdars.git
cd hamdars
npm install
```

### 2. Configure environment variables

Create a `.env` file in the project root:

```env
DATABASE_URL="postgresql://user:password@host/dbname?sslmode=require"
BETTER_AUTH_SECRET="generate with: openssl rand -base64 32"
BETTER_AUTH_URL="http://localhost:3000"
BLOB_READ_WRITE_TOKEN="vercel_blob_rw_..."
ADMIN_USER_IDS="comma-separated user ids"
GMAIL_USER="sender@gmail.com"
GMAIL_APP_PASSWORD="16-character app password"
```

<details>
<summary><b>What each variable does</b></summary>

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | Postgres connection string |
| `BETTER_AUTH_SECRET` | Secret used to sign sessions |
| `BETTER_AUTH_URL` | Public base URL of the site (also used by the sitemap). Must match your real domain in production |
| `BLOB_READ_WRITE_TOKEN` | Token for uploading listing images |
| `ADMIN_USER_IDS` | User ids allowed to open `/admin` |
| `GMAIL_USER`, `GMAIL_APP_PASSWORD` | Account used to send password reset emails |

</details>

### 3. Create the database tables

Create the authentication tables first:

```bash
npx auth@latest migrate
```

Then run [`db/schema.sql`](db/schema.sql) against your database, for example from the Neon SQL editor. It creates categories, listings, images, reports and favorites, and seeds the default categories.

### 4. Run it

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Become an admin

1. Register an account in the app.
2. Find your id: `select id, email from "user";`
3. Put it in `ADMIN_USER_IDS` and restart the server.
4. Visit `/admin`.

### Useful scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Run the production build |
| `npm run lint` | Lint the code |

## 📁 Project structure

```text
app/
├── page.tsx                  home page
├── listings/
│   ├── page.tsx              search, filters, pagination
│   ├── new/                  create listing (form and server action)
│   └── [id]/                 detail page, edit, report
├── me/                       profile, my listings, account settings
├── favorites/                saved listings
├── admin/                    report moderation
├── login/  register/         authentication pages
├── forgot-password/  reset-password/
├── api/auth/[...all]/        Better Auth handler
├── sitemap.ts  robots.ts
components/                   UI building blocks (header, footer, cards, map, carousel)
lib/                          db pool, auth, queries, validation, uploads, email
db/schema.sql                 database schema and seed data
```

## 🔒 Security

- **Authorization on the server.** Every edit, delete and sold toggle checks that the listing belongs to the signed-in user.
- **Private details.** Contact info and pickup location are only shown to signed-in users.
- **Input validation** with Zod on every form, plus file type and size checks on uploads.
- **Parameterized SQL** everywhere, with sort options mapped from a fixed allow-list.
- **Abuse limits.** Database-backed rate limiting on auth routes and a cap of 5 new listings per user per 24 hours.
- **Admin access** is restricted to explicit user ids from the environment.
- **Safer meetups.** The UI nudges users to meet on campus and never pay in advance.

## 🚢 Deployment

1. Push the repository to GitHub and import it in [Vercel](https://vercel.com/new).
2. Add every variable from the table above, with `BETTER_AUTH_URL` set to your production URL.
3. Connect a public Blob store to the project.
4. Redeploy after changing environment variables.

## 🗺 Roadmap

- [x] Authentication and profiles
- [x] Listings with images, map location, search, filters and pagination
- [x] Favorites, reporting and admin moderation
- [x] Password reset by email
- [ ] University email verification
- [ ] In-app messaging between buyer and seller
- [ ] Seller ratings and reviews
- [ ] Push and email notifications

## 🤝 Contributing

Issues and pull requests are welcome. For larger changes, please open an issue first to discuss what you would like to change.

---

<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=gradient&customColorList=12,20,30&height=110&section=footer" alt="" width="100%" />

</div>