# EstateHub — Setup Guide

## 1. Install & Run

```powershell
cd estatehub
npm install
npm run dev
```
Open http://localhost:3000

---

## 2. Enable Real Google Sign-In (Required for auth)

### Step 1 — Create Google OAuth Credentials

1. Go to https://console.cloud.google.com
2. Click the project dropdown → **New Project** → name it "EstateHub" → Create
3. In the left menu: **APIs & Services** → **OAuth consent screen**
   - User Type: **External** → Create
   - App name: `EstateHub`
   - User support email: your email
   - Developer contact: your email
   - Click **Save and Continue** through all steps
4. Go to **APIs & Services** → **Credentials**
5. Click **+ Create Credentials** → **OAuth 2.0 Client IDs**
6. Application type: **Web application**
7. Name: `EstateHub Local`
8. Under **Authorized redirect URIs**, click **+ Add URI** and enter:
   ```
   http://localhost:3000/api/auth/callback/google
   ```
9. Click **Create**
10. Copy your **Client ID** and **Client Secret**

### Step 2 — Add to .env.local

Open the `.env.local` file and replace the placeholders:

```env
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=any-long-random-string-here-eg-abc123xyz456

GOOGLE_CLIENT_ID=123456789-abcdef.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=GOCSPX-yourSecretHere
```

> **NEXTAUTH_SECRET** can be any random string. To generate one:
> ```powershell
> node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
> ```

### Step 3 — Restart the dev server

```powershell
# Stop the server (Ctrl+C), then:
npm run dev
```

Now click **Continue with Google** on the site — it will open a real Google account chooser!

---

## 3. For Production Deployment (Vercel)

1. Push code to GitHub
2. Import to Vercel (vercel.com)
3. Add these environment variables in Vercel dashboard:
   - `NEXTAUTH_URL` = `https://yourdomain.vercel.app`
   - `NEXTAUTH_SECRET` = same random string
   - `GOOGLE_CLIENT_ID` = your client ID
   - `GOOGLE_CLIENT_SECRET` = your client secret
4. In Google Console, add your Vercel URL to Authorized redirect URIs:
   ```
   https://yourdomain.vercel.app/api/auth/callback/google
   ```

---

## Project Structure

```
src/
├── app/
│   ├── page.tsx          ← Home page with search & listings
│   ├── wishlist/page.tsx ← Wishlist page
│   ├── layout.tsx        ← Root layout
│   ├── globals.css       ← Dark theme CSS
│   └── api/auth/[...nextauth]/route.ts  ← Google auth handler
├── components/
│   ├── Navbar.tsx        ← Navigation with user menu
│   ├── PropertyCard.tsx  ← Property listing card
│   ├── PropertyModal.tsx ← Property detail popup
│   └── Providers.tsx     ← Session provider
└── lib/
    └── properties.ts     ← Property data & filter logic
```
