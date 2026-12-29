# Arthur Dutra · Full-stack developer

[Portfolio](https://www.notdutra.dev/) · [Barley engineering case study](https://www.notdutra.dev/barley/) · [Résumé (PDF)](https://www.notdutra.dev/Arthur-Dutra-Resume.pdf)

This is the source for my portfolio. The Barley case study includes an interactive example of how a restaurant assigns after-midnight work to a business day. It uses sample times and runs entirely in the browser.

## Local development

Use Node.js and pnpm. Run `pnpm install --frozen-lockfile`, then `pnpm dev`. Visit [localhost:3000](http://localhost:3000/).

- `src/app/page.tsx` contains the portfolio, work history and project links.
- `src/app/barley/` contains the case study and time control.
- `src/components/Contact.jsx` sends inquiries through Web3Forms. Mock the request in tests to avoid sending real email.
- `next.config.ts` redirects links to retired pages to their current sections.

Run `pnpm build` and `pnpm start` to check the production version. Vercel deploys the main branch.
