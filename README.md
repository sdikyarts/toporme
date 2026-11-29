This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Chapter usability

Apply the Neon migrations with `npm run db:migrate`. For participants with saved research consent, Neon records first attempts in `chapter_first_attempts`.

Each 30-minute window starts when the participant first enters the chapter, including its title screen. Refreshing keeps the same window. Elapsed time includes time away from the tab. The first attempt stays on record after a skip, completion, or expiry.

The Vercel `pilot` preview uses the LogRocket project `xwafee/toporme`. Set `LOGROCKET_APP_ID` in `.env.local` for local testing or in the deployment environment for another hosted study. LogRocket records chapter routes for consenting participants whose current progress is in the study chapters. In LogRocket, create click heatmaps for `/pengantar`, `/tutorial`, or `/latihan`.
