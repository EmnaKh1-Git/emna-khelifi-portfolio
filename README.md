# Emna Khelifi — Portfolio

A React, Vite, and Tailwind CSS v4 portfolio.

## Development

```sh
npm install
npm run dev
```

Run `npm run lint` and `npm run build` to check the project.

## EmailJS configuration

Copy `.env.example` to `.env.local` and add the EmailJS service ID, template ID, and public key. Configure the EmailJS template with the form fields `name`, `email`, and `message`.

Portfolio content is maintained in `src/data/portfolio.js`. The profile photo and CV are in `public/`.

When deploying, set `og:image` in `index.html` to an absolute URL on the published domain.
