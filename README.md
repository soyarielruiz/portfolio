# Portfolio

## Development

Install dependencies with `npm ci`, then use:

- `npm run dev` to start the development server.
- `npm test` to run unit tests.
- `npm run typecheck` to check TypeScript.
- `npm run build` to create the static site in `dist/`.
- `npm run verify` to run type checking, linting, unit tests, and the production build.

The shell filters the experience timeline and selects a CV by domain. The contact
form submits directly to Web3Forms using a public client-side access key. Configure
allowed domains and Turnstile spam protection before deployment; Turnstile is not
currently integrated into the form.

Experience and project content is currently available in English only. Spanish
copy for the Product stack domain and short-name validation is pending approval,
as are translations of the English-only content. The site is not ready for
production while TODOs remain.
