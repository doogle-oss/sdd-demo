# Quickstart: Reservation Portal UI

## Local Development

The frontend is managed by Quarkus Quinoa. During development, Quarkus handles the dev server forwarding.

1. Ensure standard Quarkus backend is running:
   ```bash
   ./mvnw quarkus:dev
   ```
2. Navigate to `http://localhost:8080/quinoa` (or the root mapped by Quinoa `quarkus.quinoa.ui-root-path`).
   Quarkus will transparently run `npm run dev` (Vite) and proxy requests to it.

## Direct Frontend Development (Optional)

If you wish to work on the UI completely isolated from Quarkus:

```bash
cd src/main/webui
npm install
npm run dev
```

Remember to mock or proxy API requests to `:8080` if running Vite independently.
