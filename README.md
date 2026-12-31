# Azam Ali Portfolio

Personal portfolio of **Azam Ali — Full Stack Web, AI & App Developer**, built with Next.js, TypeScript and Tailwind CSS. Dark and light themes, navy blue and purple design, fully responsive. The contact form has a small backend (`app/api/contact/route.ts`) that emails every message to Azam's Gmail. Only one terminal is used.

## How to run it

1. Extract the zip. You will get one folder named `azam-ali-portfolio`.
2. Open VS Code, then **File -> Open Folder** and select the `azam-ali-portfolio` folder. This is the folder that contains `package.json`.
3. In VS Code open **Terminal -> New Terminal**. The terminal should already be inside the `azam-ali-portfolio` folder.
4. Run this command one time only to install everything:

   ```bash
   npm install
   ```

5. Start the portfolio:

   ```bash
   npm run dev
   ```

6. Open this address in your browser:

   ```text
   http://localhost:3000
   ```

7. To stop the server, press `Ctrl + C` in the terminal. To start again later, only run `npm run dev` (no need to run `npm install` again).

## How to edit your information

- **Name, roles, contact, skills, projects, services, education:** edit `data/portfolio.ts`. Almost everything is in this one file.
- **Hero photo:** replace `public/images/azam-ali-transparent.png` with a new transparent PNG (background removed) using the same file name. No code change is needed.
- **About photo:** replace `public/images/azam-ali-cv-photo.jpg` using the same file name.
- **CV:** replace `public/Azam-Ali-CV.pdf` with a new PDF using the same file name. Both Download CV buttons will download the new file.
- **Colors and design:** `app/globals.css`.
- **Sections:** each section is a file in the `components` folder, for example `components/Hero.tsx` and `components/Projects.tsx`.

After saving a file with `Ctrl + S`, the browser updates automatically while `npm run dev` is running.

## Project structure

```text
azam-ali-portfolio/
  app/            layout.tsx, page.tsx, globals.css
  components/     Navbar, Hero, About, Skills, Experience, Projects,
                  WhatIBuild, Education, Contact, Footer, Logo
  data/           portfolio.ts (edit your information here)
  public/         Azam-Ali-CV.pdf, favicon.svg
  public/images/  azam-ali-transparent.png, azam-ali-cv-photo.jpg
  package.json
  .env.example    contact-form email settings template (no real values)
  DEPLOY.md       Gmail App Password, GitHub and Vercel steps
```

## Notes

- The contact form posts to `/api/contact`, which emails the message to Azam's Gmail using the secret values in `.env.local` (local) or Vercel Environment Variables (live). See `.env.example` and `DEPLOY.md` for the full setup, GitHub upload and Vercel deployment steps. WhatsApp is also available as a direct alternative.
- The theme choice (dark or light) is saved in the visitor's browser.
