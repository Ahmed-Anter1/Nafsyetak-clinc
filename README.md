# Nafsyetak Mental Health Platform

A bilingual, responsive full-stack platform for a psychotherapy clinic. The
application combines a public service website with secure authentication,
online booking, content management, contact workflows, and an administrative
dashboard.

## Live Demo

- Frontend: https://dashing-sunburst-485cea.netlify.app/
- API: configured separately through `REACT_APP_API_URL`

## Highlights

- Arabic and English interfaces with automatic RTL/LTR layout
- JWT-based registration, login, protected routes, and role authorization
- Service catalogue with detailed service pages
- Appointment booking, availability checks, and booking management
- Blog and article management
- Contact form and administrative message inbox
- Admin dashboard for users, services, bookings, articles, and settings
- Optional Groq-powered AI API workflows
- Responsive React interface for desktop and mobile
- Rate limiting, validation, Helmet security headers, and restricted CORS

## Technology

| Layer | Stack |
| --- | --- |
| Frontend | React, React Router, React Bootstrap, Axios, i18next, Recharts |
| Backend | Node.js, Express.js, Mongoose, JWT, bcrypt, express-validator |
| Database | MongoDB |
| Optional AI | Groq API |
| Deployment | Netlify frontend, Vercel-ready backend |

## Project Structure

```text
.
├── nafsyetak-frontend/   # React client and admin interface
├── nafsyetak-backend/    # Express REST API and MongoDB models
└── netlify.toml          # Frontend deployment configuration
```

## Local Development

### Backend

```bash
cd nafsyetak-backend
npm install
copy .env.example .env
npm run dev
```

Configure at least these private values in `.env`:

```env
MONGODB_URI=mongodb://localhost:27017/nafsyetak
JWT_SECRET=replace-with-a-long-random-secret
FRONTEND_URL=http://localhost:3000
```

To seed the first administrator, also provide private
`ADMIN_DEFAULT_EMAIL` and `ADMIN_DEFAULT_PASSWORD` values. The project contains
no public default credentials.

### Frontend

```bash
cd nafsyetak-frontend
npm install
copy .env.example .env
npm start
```

The client expects:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

Contact details and social links are optional environment variables documented
in `nafsyetak-frontend/.env.example`. Empty values are hidden instead of showing
placeholder information.

## Production Deployment

1. Deploy `nafsyetak-backend` and configure its private environment variables.
2. Verify `GET /api/health` returns a successful response.
3. Set `REACT_APP_API_URL` in Netlify to the deployed API URL ending in `/api`.
4. Build and deploy `nafsyetak-frontend`.

Source maps are disabled in production builds. Never commit database strings,
JWT secrets, API keys, or administrator credentials.

## API Areas

- `/api/auth` — authentication and user profiles
- `/api/services` — clinic services
- `/api/bookings` — availability and appointments
- `/api/articles` — published content and article management
- `/api/contact` — contact submissions and admin inbox
- `/api/admin` — administrative operations
- `/api/clinic` — clinic settings
- `/api/ai` — optional AI-assisted workflows

## Security Notes

- Keep every secret in the hosting provider's environment-variable store.
- Rotate any credential that was previously committed or shared.
- Configure `FRONTEND_URL` with the exact deployed frontend origin.
- Use a unique administrator password and change it after initial setup.

## License

Portfolio and demonstration project. Reuse requires the owner's permission.
