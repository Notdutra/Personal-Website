# Arthur Dutra · Full-stack developer

[Portfolio](https://www.notdutra.dev/) · [Barley engineering case study](https://www.notdutra.dev/barley/) · [Résumé (PDF)](https://www.notdutra.dev/Arthur-Dutra-Resume.pdf)

I built Barley while working behind the bar. The case study includes four interactive examples of the tools my coworkers and I used.

- [Recipe search](https://www.notdutra.dev/barley/#recipes) lets you switch between names and ingredients and scale a recipe.
- [Inventory](https://www.notdutra.dev/barley/#inventory) tracks whole bottles and tenths.
- [The task list](https://www.notdutra.dev/barley/#tasks) shows recurring jobs on two consecutive days.
- [The tip-out demo](https://www.notdutra.dev/barley/#tips) walks through a sample receipt and calculates a split.

These examples use fictional data and run entirely in the browser. They never read or update a restaurant’s records.

## Local development

Use Node.js and pnpm. Run `pnpm install --frozen-lockfile`, then `pnpm dev`. Visit [localhost:3000](http://localhost:3000/).

- `src/app/page.tsx` contains the portfolio, work history and project links.
- `src/app/barley/` contains the case study and hands-on examples.
- `src/components/Contact.jsx` sends inquiries through Web3Forms. Mock the request in tests to avoid sending real email.
- `next.config.ts` redirects links to retired pages to their current sections.

To check the demo logic with Node 26, run `node --test tests/barley-demo.test.mjs`.

Run `pnpm build` and `pnpm start` to check the production version. Vercel deploys the main branch.
