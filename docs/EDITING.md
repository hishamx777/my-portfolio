# Editing the site without touching code

Every word, link, photo and checklist on the site lives in `/content/*.json`.
The editing panel (Keystatic) at **/keystatic** shows those files as simple forms.

| Form in the panel | File | What it controls |
| --- | --- | --- |
| Profile, links and photos | `content/profile.json` | name, email, WhatsApp, GitHub, LinkedIn, CV file, the 3 photos, the 3 chapter names |
| Home: the plan board | `content/home.json` | headline, sticky note checklist, notes on the board |
| Chapter: builder | `content/builder.json` | the IQHire page |
| Chapter: engineer | `content/engineer.json` | projects, education, honors, toolkit, quotes |
| Chapter: mentor | `content/mentor.json` | teaching topics, teaching log, student quotes |

Tips:
- A quotes list left empty hides that section.
- The Download CV button only appears after you upload a CV in "Profile, links and photos".
- Photos go to `public/images`. Keep them portrait (about 4:5) so they fit the frames.

## Option 1: edit on your computer (works today)

```bash
npm install        # first time only
npm run dev
```

Open http://localhost:3000/keystatic, edit, press **Save**. The JSON files change on disk;
commit and push them, and Vercel deploys the site.

## Option 2: edit on the live site (one-time setup, about 10 minutes)

After this, you open `https://hisham-mislhy.vercel.app/keystatic` from any
device, sign in with GitHub, and every Save becomes a commit to `main`. Vercel redeploys
in about a minute. Nothing else to run.

1. On your computer, in this folder, create a file named `.env` with one line:
   ```
   NEXT_PUBLIC_KEYSTATIC_STORAGE=github
   ```
2. Run `npm run dev` (on Windows PowerShell: `npm.cmd run dev`) and open
   http://localhost:3000/keystatic. It moves to 127.0.0.1; that is expected.
3. Click **Log in with GitHub**. The **Keystatic Setup** page opens. In **Deployed App URL**
   write `https://hisham-mislhy.vercel.app`, leave the organization empty, and create the
   app. Give it a name (for example `hisham-site-editor`) and install it on the
   `my-portfolio` repository only.
4. When you come back, Keystatic has added four lines to `.env`:
   `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`,
   `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`.
5. In Vercel: Project → Settings → Environment Variables, add all five lines from `.env`
   (including `NEXT_PUBLIC_KEYSTATIC_STORAGE=github`).
6. In GitHub: Settings → Developer settings → GitHub Apps → your app → **Callback URL**, add
   `https://hisham-mislhy.vercel.app/api/keystatic/github/oauth/callback`.
7. Redeploy on Vercel. Open `/keystatic` on the live site and sign in.

`.env` holds secrets. It is in `.gitignore`; never commit it.

Until step 5 is done, `/keystatic` on the live site only shows a "not set up yet" note.
