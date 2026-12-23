# SunPeak Solar Services

SunPeak's site uses the responsive editorial layout from Scent Design and includes SunPeak's solar services, package pricing, training, project photos, reviews, video stories, estimator and contact information.

## Run the frontend

```sh
cd client
npm ci
npm run dev
```

The frontend has a built-in sample solar products list if no API is configured. For the complete app with admin/catalog support, configure the server below and set `VITE_API_URL` in the client to the deployed API origin.

## Run the API

Requires Node.js 18.18+ and MongoDB.

```sh
cd server
npm ci
cp .env.example .env
```

Set `MONGO_URI`, an `ADMIN_PASSWORD` of at least 8 characters, and a `JWT_SECRET` of at least 16 characters in `server/.env`, then start the API:

```sh
npm start
```

The Render Blueprint in `render.yaml` creates a web API and static frontend. Configure the required database and admin secrets in Render before deployment.

## Business information

The SunPeak contact defaults are in `client/src/config.js` and `server/index.js`. Verify prices, system inclusions, training dates, warranty terms and certifications with SunPeak before publishing or accepting orders. The calculator is an estimate and is not a substitute for a site assessment.
