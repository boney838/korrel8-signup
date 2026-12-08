# Korrel8 app (app.korrel8.ai)

Sign-up / sign-in with Clerk. After signing in, each user sees their own unique, shareable link.

- `src/proxy.ts`: every page except `/sign-in` and `/sign-up` requires a signed-in user
- `src/app/page.tsx`: the signed-in page that shows the user's link
- `src/lib/user-link.ts`: makes an 8-character code from the Clerk user ID and saves it to the user's
  `publicMetadata.linkCode`. The same user always gets the same code. The link is `LINK_BASE_URL` + code.

The marketing site stays on Framer at `korrel8.ai`. This app is deployed separately and served at the
`app.` subdomain.

## 1. Clerk setup

1. Create an application at https://dashboard.clerk.com (choose your sign-in methods, e.g. email + Google).
2. Copy `.env.example` to `.env.local` and paste in the publishable and secret keys.
3. `npm install && npm run dev`, then open http://localhost:3000.

## 2. Deploy to Vercel

```sh
vercel            # link/create the project
vercel env add NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY production
vercel env add CLERK_SECRET_KEY production
# also add the other variables from .env.example
vercel --prod
```

## 3. Point app.korrel8.ai at it

1. Vercel → Project → Settings → Domains → add `app.korrel8.ai`.
2. Wherever the DNS for korrel8.ai is managed (your registrar, or Framer if you bought the domain there), add:
   `CNAME  app  →  cname.vercel-dns.com` (use the exact value Vercel shows you).
   This doesn't touch the records that point `korrel8.ai` at Framer.

## 4. Clerk production instance

In the Clerk dashboard, switch to **Production**, set the domain to `korrel8.ai`, and add the DNS
records Clerk lists (for example `clerk.korrel8.ai`, `accounts.korrel8.ai`, and the email records) in the same
DNS provider. Then replace the Vercel env vars with the production `pk_live_` / `sk_live_` keys and redeploy.

## Linking from Framer

Point the "Sign in" and "Get started" buttons on the Framer site to `https://app.korrel8.ai/sign-in` and
`https://app.korrel8.ai/sign-up`.
