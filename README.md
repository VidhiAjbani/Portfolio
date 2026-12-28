# Vidhi Ajbani · AI Engineer

I'm an AI engineer based in New York City. I build tools that help people make decisions from data, from spotting transit delays to finding conflicting insurance information.

[Résumé](public/Vidhi_Ajbani_Resume.pdf) · [LinkedIn](https://www.linkedin.com/in/vidhi-ajbani-5858b1200/) · [Email](mailto:vidhiajbani22@gmail.com)

![Portfolio homepage with Vidhi Ajbani's name beside a circular mesh in teal, blue, and violet](docs/portfolio.jpg)

## Explore the portfolio

I built this site with React 19, Vite 6, and CSS. The interactive skills bubbles and experience timeline show where I've used different tools. Open a project card to explore its workflow, technical choices, and results.

| Project | What I worked on |
| --- | --- |
| **NYC Transit Hub** | Turned live MTA data into a dashboard of delays across more than 400 routes. |
| **MedAI** | Built training and evaluation pipelines for diagnostic models and tracked experiments with MLflow. |
| **Krishi Junction** | Built a mobile app that helped over 200 users choose crops and fertilizers for local conditions. |
| **PayerFlowAI** · Prototype | Compared insurance details from a simulated payer portal and phone call to flag discrepancies for review. |
| **HealOps AI** · In design | Designed a way to distinguish failed pipeline jobs that can safely retry from changes that need an engineer's approval. |

## Run locally

Use Node.js 22 and npm. From a terminal, run the following commands.

```sh
git clone https://github.com/VidhiAjbani/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Open [localhost on port 8765](http://127.0.0.1:8765/). Vite reloads the page as you edit.

## Update the site

| To change | Edit |
| --- | --- |
| Bio, projects, skills, experience, and milestones | [src/portfolio.js](src/portfolio.js) |
| Page sections and contact form | [src/App.jsx](src/App.jsx) |
| Photo stack and section navigation | [src/Extras.jsx](src/Extras.jsx) |
| Colors, layout, and responsive styles | [style.css](src/style.css) and [extras.css](src/extras.css) |
| Personal photos | [src/photos](src/photos) |
| Résumé, favicon, and mesh artwork | [public](public) |

### Contact delivery

The contact form sends each message once to [Formspree](https://formspree.io/). The default public form ID is in [src/contact.js](src/contact.js). Manage the notification address in the Formspree dashboard. If delivery is uncertain, visitors can open a prefilled draft in Gmail or their email app.

To use a different form, copy the ID after `/f/` from its endpoint and set it in `.env.local` at the project root.

```dotenv
VITE_FORMSPREE_FORM_ID=YOUR_FORM_ID
```

Restart Vite and check that the form says **Send via Formspree**. Set the same variable in the hosting provider's build environment before rebuilding. Vite exposes this value to browsers, so use only the public form ID. Keep passwords and API keys out of it.

### Test and deploy

| Command | Purpose |
| --- | --- |
| `npm test` | Build the site and run Playwright checks in Google Chrome across 12 viewport sizes. |
| `npm run record` | Record desktop and mobile walkthroughs in `recordings/`. |
| `npm run build` | Generate the production site in `dist/`. |
| `npm run preview` | Serve the production build locally at the URL shown in the terminal. |

Install Google Chrome before running browser checks. Tests intercept contact requests, so they send no email. Before launch, submit a distinctive subject and a multiline message and verify both in the receiving inbox.

For static hosting, use `npm run build` as the build command and `dist` as the publish directory.

Set `VITE_SITE_URL` to the full public HTTPS address of the portfolio in the hosting provider's build environment, including any subdirectory. Rebuild after changing domains. This sets the canonical URL and absolute social preview links. Without a domain the build uses a relative preview image and omits the canonical URL.
