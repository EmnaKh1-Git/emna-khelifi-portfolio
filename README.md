# Emna Khelifi | Portfolio

Personal portfolio of **Emna Khelifi**, final-year Software Architecture Engineering student at ESPRIT, looking for a **6-month PFE internship** in full-stack development, DevOps/CI-CD and AI LLM agents.

**Live site:** [ADD YOUR VERCEL LINK HERE]

![Portfolio screenshot](./public/screenshot.png)

> Add a screenshot of the site at `public/screenshot.png`, or update the path above.

---

## Features

- Responsive design (mobile, tablet, desktop)
- Dark / light mode with saved preference
- Animated hero with typing effect and availability badge
- About section with education and languages
- Skills grouped by category
- Projects grid with category filters (All, Full Stack, AI, Mobile)
- Experience timeline
- Contact form with validation, sent through EmailJS (no backend needed)
- Downloadable CV
- Smooth animations and scroll progress bar
- SEO meta tags and Open Graph tags

## Tech stack

| Category | Tools |
|---|---|
| Framework | React, Vite |
| Styling | Tailwind CSS v4 |
| Animation | Framer Motion |
| Icons | Lucide React, React Icons |
| Contact form | EmailJS |
| Hosting | Vercel |

## Project structure

```
my-portfolio/
├── public/              # Static files (CV, images, favicon)
├── src/
│   ├── components/      # Reusable components (Navbar, Footer, cards...)
│   ├── sections/        # Page sections (Hero, About, Projects...)
│   ├── data/
│   │   └── portfolio.js # All the content of the site
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css        # Tailwind import and design tokens
├── index.html
└── vite.config.js
```

## Getting started

### Prerequisites

- Node.js 18 or higher
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/EmnaKh1-Git/emna-khelifi-portfolio.git

# Go into the project
cd emna-khelifi-portfolio

# Install dependencies
npm install

# Create your environment file
cp .env.example .env
```

Fill in your values in `.env` (see below), then start the dev server:

```bash
npm run dev
```

Open http://localhost:5173.

### Build for production

```bash
npm run build
npm run preview
```

## Environment variables

The contact form uses [EmailJS](https://www.emailjs.com/). Create a `.env` file at the project root:

```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

| Variable | Where to find it |
|---|---|
| `VITE_EMAILJS_SERVICE_ID` | EmailJS dashboard, Email Services |
| `VITE_EMAILJS_TEMPLATE_ID` | EmailJS dashboard, Email Templates |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS dashboard, Account, General |

The EmailJS template uses these variables: `from_name`, `from_email` and `message`.

Restart the dev server after changing `.env`. Never commit the `.env` file (it is already in `.gitignore`).

## Customize the content

All the text of the site (profile, education, experience, projects, skills) lives in a single file:

```
src/data/portfolio.js
```

- **Project links:** set `github` or `live` in each project. Empty links hide the button.
- **Project images:** put images in `public/projects/` and add `image: "/projects/name.png"`.
- **CV:** replace `public/Emna_Khelifi_CV.pdf`.
- **SEO:** edit the title and description in `index.html`.

## Deployment

The site is deployed on **Vercel**:

1. Push the repository to GitHub.
2. Import it on [vercel.com](https://vercel.com) (Vite is detected automatically).
3. Add the three `VITE_EMAILJS_...` variables in *Settings, Environment Variables*.
4. Deploy. Every `git push` to `main` redeploys the site.
5. In EmailJS, add your Vercel domain in the Security settings.

## Contact

- Email: Emna.khelifi@esprit.tn
- LinkedIn: [Emna Khelifi](https://www.linkedin.com/in/emna-khelifi-645a91264/)
- GitHub: [EmnaKh1-Git](https://github.com/EmnaKh1-Git)

## License

This project is open for reference. Please do not copy the personal content (text, CV, photos). If you like the design, feel free to be inspired by it.