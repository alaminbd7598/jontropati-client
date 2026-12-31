# Jontropati

Jontropati is an equipment rental platform for Bangladesh. People rent construction, photography, farm, transport, electronic and event equipment by the day, week or month. Owners list what they have and earn from it, and an admin checks every listing.

This is the website. The API lives in [jontropati-server](https://github.com/alaminbd7598/jontropati-server).

- **Live site:** https://jontropati-client.vercel.app
- **Live API:** https://jontropati-server-zeta.vercel.app

## Key features

**For everyone**

- Search by name, location or category, with filters for category, rental type, price range and availability. Sorting and filtering run on the server.
- Email login and Google login. Passwords need an uppercase letter, a lowercase letter and at least 6 characters.
- Light and dark theme, saved in Local Storage.
- On phones: a bottom tab bar, bottom sheets and a fixed Book Now bar.

**Customers**

- Book equipment for chosen dates. The form checks stock for those dates and shows the total.
- Pay with Stripe Checkout, and finish or cancel an unpaid booking later.
- Save favorites, follow rentals and review a completed rental.

**Owners**

- Add, update and delete equipment, with image upload through imgbb.
- See every booking, total earnings, monthly earnings and best earning items.

**Admins**

- Approve, reject, update or delete listings.
- Change roles, suspend or delete accounts.
- Change booking status and refund a paid booking.
- See users, bookings, revenue and monthly charts.

## npm packages

| Package | Used for |
| --- | --- |
| next, react | App Router website |
| @heroui/react, @heroui/styles, tailwindcss | Interface components and styling |
| better-auth, mongodb | Accounts, sessions and JWTs, stored in MongoDB |
| framer-motion | Banner, featured and category animations |
| recharts | Dashboard charts |
| lucide-react | Icons |
| @fontsource/barlow, @fontsource/barlow-condensed, @fontsource/hind-siliguri | Fonts |
| server-only | Keeps server code out of the browser |

## Run it locally

You need Node.js 20 or newer, a MongoDB replica set (MongoDB Atlas works) and the API running.

```bash
npm install
cp .env.example .env   # then fill in the values
npm run dev
```

The site opens at http://localhost:3000. Use the same database for the site and the API, because the API reads the public login keys from it.

## Environment variables

| Name | What it is |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string, the same as the API |
| `DB_NAME` | Database name, `jontropati` by default |
| `API_URL` | Address of the API, for example `http://localhost:5000` |
| `BETTER_AUTH_SECRET` | A long random string that protects sessions |
| `BETTER_AUTH_URL` | Address of this site. Not needed on Vercel |
| `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` | Google login. The button is hidden when they are empty |
| `IMGBB_API_KEY` | Image upload. People can still paste a link without it |

## Folders

```
src/app          pages, layouts and route handlers
src/components   interface parts, grouped by feature
src/actions      server actions that change data
src/lib          login, API client, types and helpers
```
