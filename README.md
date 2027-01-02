# iCurrency Web

Static site generator behind [icurrency.app](https://icurrency.app), the web edition of the iCurrency app for iOS and Android.

It turns a live exchange-rate feed into about 6,800 static pages: one for every currency pair, one for every currency, plus travel-money notes. It has no runtime dependencies.

## Usage

Requires Node.js 22 or later.

```sh
npm run build            # fetch live rates, write public/
npm run build:offline    # reuse the last fetched data in data/cache.json
npm run build -- --limit=10   # only the first 10 currencies, for quick previews
npm test
```

## Structure

| Path | Role |
|---|---|
| `src/build.mjs` | Command-line entry point |
| `src/data.mjs` | Fetches the rates and the 90-day history |
| `src/rates.mjs` | Pair rates, historical series and trends |
| `src/site.mjs` | Decides which pages exist and writes them |
| `src/pages/` | One template per page type |
| `src/components.mjs`, `src/svg.mjs` | Shared markup, charts and banknote ornaments |
| `src/travel.mjs` | Hand-written cash notes per destination |
| `test/` | Unit tests, plus a build that checks every internal link |

## Deployment

GitHub Actions tests, rebuilds and deploys to Firebase Hosting twice a day and on every push to `main`. It needs the `FIREBASE_SERVICE_ACCOUNT_ICURRENCY` secret.
