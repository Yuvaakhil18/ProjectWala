# ProjectWala

A student project studio website built with Next.js.

## Local development

Run `npm install` and `npm run dev` in this directory. Open http://localhost:3000.

## Enquiry email

The request form posts to the Next.js route at `/api/enquiries`. It sends the enquiry to projectwala45@gmail.com and attempts an acknowledgement to the visitor. Gmail API credentials are required before submissions work. Messages are not stored in a database. The inbox is the initial record of enquiries.

1. Create a Google Cloud project and enable the Gmail API.
2. Configure the OAuth consent screen and create an OAuth client. Authorize projectwala45@gmail.com with the `https://www.googleapis.com/auth/gmail.send` scope and offline access to obtain a refresh token. Follow the [Google server authorization guide](https://developers.google.com/workspace/gmail/api/auth/web-server).
3. Set GMAIL_CLIENT_ID, GMAIL_CLIENT_SECRET and GMAIL_REFRESH_TOKEN in your local .env.local or Vercel environment settings. Keep them private. External OAuth apps in Testing can have refresh tokens expire after seven days. Review Google's publishing and verification requirements before launch.
4. Create a Cloudflare Turnstile widget for the deployed hostname. Set NEXT_PUBLIC_TURNSTILE_SITE_KEY and TURNSTILE_SECRET_KEY in Vercel. Add the local hostname for testing if needed. Production requests require the secret and a successful verification.
5. Redeploy after setting environment variables. Test a submission with a mailbox you control and check both the owner notification and the visitor acknowledgement.

The acknowledgement is best-effort. A failed acknowledgement is logged, while an accepted owner notification still counts as a received enquiry. Add a durable database and retry queue if delivery tracking is required.

## Vercel deployment

Import this directory as the project root. Set the environment variables above in the appropriate Vercel environments. A default vercel.app address can be used without buying a domain. Run `npm run build` before deployment.

The legacy FastAPI folder is a separate development scaffold. Its inquiry endpoints have no authentication. Do not expose it publicly. The sample admin pages are disabled in production until authentication and real data management are implemented.

## Suggested next steps

- Add durable enquiry storage, delivery retries and monitoring.
- Add an authenticated enquiry inbox if email alone becomes insufficient.
- Review public content, privacy information, accessibility and mobile layouts before launch.
