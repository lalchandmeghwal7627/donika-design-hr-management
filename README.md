<div align="center">

# Donika Design — HR Management Portal

**A secure HR operations and payroll management application**

![React](https://img.shields.io/badge/Frontend-React-61DAFB?logo=react&logoColor=111827)
![Tailwind](https://img.shields.io/badge/Styles-Tailwind_CSS-06B6D4?logo=tailwindcss&logoColor=white)
![Node](https://img.shields.io/badge/Backend-Node.js-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/API-Express-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?logo=mongodb&logoColor=white)

</div>

## Overview

Donika Design HR Management Portal is a full-stack application for authorized HR staff to manage employee information and payroll operations. It uses React and Tailwind CSS on the frontend, Node.js and Express for the API, and MongoDB for persistent storage. Public self-registration is disabled.

## UI Preview

The login page has a split layout with a dark Donika Design brand panel and a light secure sign-in panel.

![Donika Design HR login screen](docs/screenshots/hr-login.webp)

## Main Features

- HR-only email/password authentication.
- Employee master records.
- Employee loans and EMI repayment schedules.
- Allowance and advance vouchers.
- Monthly HR salary/payroll sheet.
- Protected HR workspace routes.
- Access-token and refresh-token authentication.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React, Tailwind CSS |
| Routing | React Router |
| Backend | Node.js, Express |
| Database | MongoDB, Mongoose |
| Authentication | Access and refresh tokens |

## Project Structure

```text
donika-hr-portal/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── routes/
│   └── package.json
├── server/                 # Express backend
│   ├── scripts/
│   │   └── seedHr.js
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── app.js
│   └── package.json
├── docs/
│   └── screenshots/
└── README.md
```

## Requirements

- Node.js (LTS recommended)
- npm
- MongoDB local service or a MongoDB connection URI

## Installation

Run these commands from the project root:

```bash
npm install --prefix client
npm install --prefix server
```

## Backend Environment

Create `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/donika_hr
JWT_ACCESS_SECRET=replace_with_a_long_random_access_secret
JWT_REFRESH_SECRET=replace_with_a_different_long_random_refresh_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development

HR_NAME=Donika HR Admin
HR_EMAIL=your-hr-email@example.com
HR_PASSWORD=replace_with_a_unique_password_of_at_least_12_characters
```

**Security:** Do not commit `.env` or share real passwords, token secrets, or database credentials. Use a unique password of at least 12 characters.

## Create the Initial HR Account

From the project root:

```bash
npm run seed:hr --prefix server
```

The seed script reads the HR account values from `server/.env`.

## Run the Application

Start the backend in terminal 1:

```bash
npm run dev --prefix server
```

Start the frontend in terminal 2:

```bash
npm run dev --prefix client
```

Open the Vite URL printed in the frontend terminal, commonly:

```text
http://localhost:5173
```

Login page:

```text
http://localhost:5173/login
```

## Login

Use the HR email and password configured in `server/.env` and seeded into MongoDB. Changing `.env` does not necessarily change an account already stored in the database.

## Environment Variables

| Variable | Purpose |
|---|---|
| `PORT` | Backend port |
| `MONGO_URI` | MongoDB connection string |
| `JWT_ACCESS_SECRET` | Access-token signing secret |
| `JWT_REFRESH_SECRET` | Refresh-token signing secret |
| `CLIENT_URL` | Frontend origin |
| `NODE_ENV` | Runtime environment |
| `HR_NAME` | Initial HR display name |
| `HR_EMAIL` | Initial HR email |
| `HR_PASSWORD` | Initial HR password (minimum 12 characters) |

## Troubleshooting

### `MONGO_URI` is undefined

- Ensure `.env` is inside `server/`.
- Check the exact spelling `MONGO_URI`.
- Ensure dotenv loads before the database connection is initiated.
- Restart the backend after editing `.env`.

### `HR_PASSWORD must be at least 12 characters`

Set a unique password of at least 12 characters in `server/.env`, then run:

```bash
npm run seed:hr --prefix server
```

### `Invalid HR email or password`

- Check that the email matches `HR_EMAIL`.
- Use the password that was used when the HR account was seeded.
- Confirm the backend connects to the expected MongoDB database.
- Review backend terminal logs for details.

### Frontend opens but API calls fail

- Confirm the backend is running.
- Check the frontend API base URL and `CLIENT_URL`.
- Review browser developer-console and backend errors.

## Security Recommendations

- Never commit `.env`.
- Replace example secrets before use.
- Use HTTPS and strong unique secrets in production.
- Restrict database network access and maintain secure backups.
- Limit employee and payroll data access to authorized HR personnel.

## Project Note

This README describes the project workflow and the modules identified for this application. Verify actual routes, scripts, and production settings against the source code before deployment.

<div align="center">

**Donika Design — People & Payroll**  
*Internal HR workspace*

</div>
