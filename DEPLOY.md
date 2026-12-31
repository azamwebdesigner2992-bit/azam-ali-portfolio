# Deploy the Portfolio Live (GitHub + Vercel) and Connect Gmail

The contact form sends every message to your Gmail
(**azamwebdesigner2992@gmail.com**) through the backend in
`app/api/contact/route.ts`. For that, the website needs three secret
values. They are never written in the code. They live in a `.env.local`
file on your computer and in **Environment Variables** on Vercel.

Follow the steps in order. Do not skip a step.

---

## Step 1: Create a Gmail App Password

An App Password is a special 16-character password only for this website.
Your real Gmail password is never used.

1. Open your Gmail account: **azamwebdesigner2992@gmail.com**.
2. Go to **Google Account** (click your profile picture, then
   **Manage your Google Account**).
3. Open **Security** on the left side.
4. Under **How you sign in to Google**, turn **2-Step Verification** ON
   if it is not already on. Finish the setup Google shows you.
5. Still in **Security**, open **App passwords**.
   (If you cannot see it, type "App passwords" in the search box at the
   top of the Google Account page.)
6. In the **App name** box type: `Portfolio`
7. Click **Create**.
8. Google shows a **16-character password**. Copy it now, because Google
   will not show it again.
9. Keep it safe. Do **not** send it in chat, do **not** put it in any
   code file, and do **not** upload it to GitHub. It goes only in
   `.env.local` (Step 2) and in Vercel (Step 5).

---

## Step 2: Test on your own computer first

1. Open the `azam-ali-portfolio` folder in VS Code
   (**File -> Open Folder**). This is the folder with `package.json`.
2. In the file list, find `.env.example`. Copy it and rename the copy to:

   ```text
   .env.local
   ```

3. Open `.env.local` and fill in your real values:

   ```text
   GMAIL_USER=azamwebdesigner2992@gmail.com
   GMAIL_APP_PASSWORD=your16characterapppassword
   CONTACT_TO_EMAIL=azamwebdesigner2992@gmail.com
   ```

   - `GMAIL_USER` — the Gmail that sends the mail.
   - `GMAIL_APP_PASSWORD` — the 16-character App Password from Step 1.
     Type it without spaces.
   - `CONTACT_TO_EMAIL` — where messages arrive: your Gmail.

4. Save the file with **Ctrl + S**.
5. Open **Terminal -> New Terminal** and run:

   ```bash
   npm install
   ```

6. Then run:

   ```bash
   npm run dev
   ```

7. Open `http://localhost:3000`, go to the **Contact** section, fill in
   the form with your own name and email, and click **Send Message**.
8. You should see: **"Message sent successfully. I will reply soon."**
9. Open your Gmail inbox. A mail with the subject
   **"New Portfolio Message from ..."** should arrive within a minute.
   If it is not in the Inbox, check the **Spam** folder once.

If the form shows an error, check `.env.local` again: exact names
`GMAIL_USER`, `GMAIL_APP_PASSWORD`, `CONTACT_TO_EMAIL`, no spaces around
the `=` sign, App Password typed without spaces. After changing
`.env.local`, stop the server with **Ctrl + C** and run `npm run dev`
again.

---

## Step 3: Upload the code to GitHub

1. Go to **github.com** and sign in with your account
   **azamwebdesigner2992-bit**.
2. Click the **+** button at the top right, then **New repository**.
3. **Repository name:** `azam-ali-portfolio`
4. Choose **Public** (or Private, both work with Vercel).
5. Do **not** tick "Add a README file". Click **Create repository**.
6. On the next page GitHub shows commands. In VS Code, open
   **Terminal -> New Terminal** inside the `azam-ali-portfolio` folder
   and run these commands one by one:

   ```bash
   git init
   git add .
   git commit -m "Azam Ali portfolio"
   git branch -M main
   git remote add origin https://github.com/azamwebdesigner2992-bit/azam-ali-portfolio.git
   git push -u origin main
   ```

7. Refresh the GitHub repository page. You should see the project files:
   `app`, `components`, `data`, `public`, `package.json`, and others.
8. **Important:** you should **not** see `.env.local` in the list. The
   `.gitignore` file already blocks it. If you ever see `.env.local` on
   GitHub, delete it there and create a new App Password (Step 1),
   because the old one is no longer secret.

---

## Step 4: Import the project into Vercel

1. Go to **vercel.com** and sign in. Choose **Continue with GitHub** so
   Vercel can see your repositories.
2. Click **Add New...** then **Project**.
3. Find **azam-ali-portfolio** in the list and click **Import**.
4. Vercel detects **Next.js** automatically. Leave **Framework Preset**,
   **Root Directory**, **Build Command** and **Output Directory** as
   they are. Do not change them.
5. **Before** clicking Deploy, do Step 5 first so the contact form works
   from the first minute.

---

## Step 5: Add the secret values in Vercel

1. On the import page, open the **Environment Variables** section.
   (If you already deployed, go to your project, then
   **Settings -> Environment Variables**.)
2. Add these three variables, one by one. Type the **Name** exactly as
   written and paste the **Value**:

   | Name                 | Value                               |
   | -------------------- | ----------------------------------- |
   | `GMAIL_USER`         | `azamwebdesigner2992@gmail.com`     |
   | `GMAIL_APP_PASSWORD` | your 16-character App Password      |
   | `CONTACT_TO_EMAIL`   | `azamwebdesigner2992@gmail.com`     |

3. For each one, keep all environments ticked
   (**Production, Preview, Development**) and click **Add** / **Save**.
4. If you added the variables **after** the first deploy, go to the
   **Deployments** tab, open the latest deployment menu (**...**) and
   click **Redeploy**, so the live site picks up the new values.

---

## Step 6: Deploy and test the live portfolio

1. Click **Deploy** and wait for the build to finish.
2. Vercel shows your live link, like
   `https://azam-ali-portfolio.vercel.app`. Open it.
3. Check the full site: hero, projects, skills, Download CV, and the
   Facebook and LinkedIn icons.
4. Go to **Contact**, send yourself a test message from the form.
5. Open your Gmail. The message should arrive with the subject
   **"New Portfolio Message from ..."**. Press **Reply** in Gmail to
   answer the visitor directly, because the reply goes to their email.

Your portfolio is now fully live, and every contact-form message comes
to your Gmail.

---

## Later updates

Whenever you change the code:

```bash
git add .
git commit -m "Update portfolio"
git push
```

Vercel deploys the new version automatically after every push.

## Safety rules

- The App Password goes only in `.env.local` and Vercel Environment
  Variables. Never in chat, never in code, never on GitHub.
- If the App Password ever leaks, delete it in Google Account ->
  Security -> App passwords and create a new one, then update
  `.env.local` and Vercel.
- `.env.example` is safe to share because it has no real values.
