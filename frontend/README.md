# Employee Management System Frontend

React 18 + Vite frontend for the Spring Boot Employee Management System API.

## Run Locally

```bash
npm install
npm run dev
```

The Vite development server proxies `/api` to `http://localhost:8080/api`, so keep the backend running on port `8080`.

## Useful Scripts

```bash
npm run lint
npm run build
```

## API Base

The default frontend API base is `/api`. Override it with:

```bash
VITE_API_BASE_URL=http://localhost:8080/api
```
