# Donika HR Server

Express REST API backed by MongoDB/Mongoose. Authentication is HR-only; the seed script is the only supported way to provision the initial HR user.

```bash
cp .env.example .env
npm install
npm run seed:hr
npm run dev
```
