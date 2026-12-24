# SunPeak Solar Services

SunPeak's site uses the responsive editorial layout from Scent Design and includes SunPeak's solar services, package pricing, training, project photos, reviews, video stories, estimator and contact information.

## Run the frontend

```sh
cd client
npm ci
npm run dev
```

The frontend requests the live catalog from the API. Local Vite requests use the `/api` and `/uploads` proxy to `localhost:5000`; for a separate static deployment, set `VITE_API_URL` (or the supported legacy alias `VITE_BACKEND_URL`) to this project's API origin. While the catalog is loading or unreachable, the site displays a rotating FAQ and keeps package information available.

## Run the API

Requires Node.js 18.18+ and MongoDB.

```sh
cd server
npm ci
cp .env.example .env
```

Set `MONGO_URI` (or the original SunPeak alias `MONGODB_URI`), an `ADMIN_PASSWORD` of at least 8 characters, and a `JWT_SECRET` of at least 16 characters in `server/.env`, then start the API. `MONGO_DB_NAME` optionally selects the database within a MongoDB cluster:

```sh
npm start
```

The API uses SunPeak-specific collections so it will not overwrite the source app's data. To copy existing product records from the original SunPeak `e-commerce.products` collection, configure access to that MongoDB cluster, set `MONGO_DB_NAME=e-commerce`, then run `npm run migrate:sunpeak` from `server/`. The migration copies valid product names, prices, categories and image URLs into the new catalog and leaves original records untouched. Review the target database and take a backup before migrating.

The Render Blueprint in `render.yaml` creates a web API and static frontend. Configure the MongoDB URI and admin secrets in Render before deployment; ensure your database provider permits connections from the API host. The backend also supports SunPeak's original `CLOUDINARY_NAME`, `CLOUDINARY_API_KEY`, and `CLOUDINARY_SECRET_KEY` for image uploads, plus `EMAIL_USER` and `EMAIL_PASS` as aliases for SMTP email delivery. The public CORS origin is wired from the deployed frontend service.

## Business information

The SunPeak contact defaults are in `client/src/config.js` and `server/index.js`. Contact form messages are sent through the API when SMTP is configured; WhatsApp remains available as a direct contact option. Verify prices, system inclusions, training dates, warranty terms and certifications with SunPeak before publishing or accepting orders. The calculator is an estimate and is not a substitute for a site assessment.

The original SunPeak repository's Stripe and Razorpay keys are not consumed by this site: the package pages currently request quotes through WhatsApp and do not take payments online.
