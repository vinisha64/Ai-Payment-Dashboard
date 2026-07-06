# Nimbus — AI Payment Dashboard

A full-stack, AI-powered payment dashboard: Razorpay UPI/card payments, Firebase Auth +
real-time Firestore sync, Claude-powered anomaly detection on every transaction, and
Chart.js analytics (spend trends, category breakdown, income vs expense).

## Stack
- **Frontend:** React 18 + Vite, React Router, Context API, Chart.js, custom CSS
- **Backend:** Node.js + Express, Razorpay SDK, Firebase Admin SDK, Anthropic SDK
- **Auth & DB:** Firebase Authentication (Google sign-in) + Cloud Firestore
- **Payments:** Razorpay (test mode)
- **AI:** Claude (Anthropic API) for real-time anomaly/fraud scoring

## Features
- Google sign-in, per-user data isolation
- Add money via real Razorpay checkout (test mode), with server-side signature verification
- Send money (simulated UPI transfer) with balance checks
- Every transaction is scored by Claude for anomalies (unusual amount, time, merchant, frequency)
- Anomaly banners + a "flagged only" filter in the transaction list
- Real-time transaction list (Firestore `onSnapshot`, updates instantly across tabs/devices)
- Analytics: 14-day spend trend line, income vs expense bar, category pie/doughnut
- Category budgets with progress bars and over-budget warnings
- Search, filter, and CSV export of transactions
- Dark/light theme toggle, fully responsive (mobile sidebar drawer)

## Project structure
```
ai-payment-dashboard/
├── backend/            # Express API (Razorpay + Claude)
└── frontend/            # React app (Vite)
```

---

## Setup — step by step

### 1. Unzip the project
Unzip the file anywhere on your computer, e.g. `Desktop/ai-payment-dashboard`.

### 2. Install Node.js
You need Node.js 18+. Check with:
```
node -v
```
If not installed, download from https://nodejs.org (LTS version).

### 3. Create a Firebase project
1. Go to https://console.firebase.google.com → **Add project**.
2. Once created, go to **Build → Authentication → Get started → Sign-in method → Google → Enable**.
3. Go to **Build → Firestore Database → Create database** (start in test mode, or use
   `firestore.rules` from this repo for proper security).
4. Go to **Project settings (gear icon) → General → Your apps → Web app (</>)**. Register an
   app, and copy the `firebaseConfig` values — you'll need them in step 6.
5. Go to **Project settings → Service accounts → Generate new private key**. This downloads a
   JSON file — you'll need its contents in step 5.

### 4. Get Razorpay test keys
1. Sign up at https://dashboard.razorpay.com/signup (free).
2. Go to **Settings → API Keys → Generate Test Key**.
3. Copy the **Key Id** and **Key Secret**.

### 5. Get a Claude (Anthropic) API key
1. Sign up at https://console.anthropic.com.
2. Go to **API Keys → Create Key** and copy it.

### 6. Configure the backend
```
cd ai-payment-dashboard/backend
cp .env.example .env
```
Open `.env` and fill in:
- `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET` — from step 4
- `ANTHROPIC_API_KEY` — from step 5
- `FIREBASE_SERVICE_ACCOUNT` — paste the **entire contents** of the JSON file from step 3,
  as one single line (no line breaks)

Then install and run:
```
npm install
npm start
```
You should see: `🚀 Server running on http://localhost:5000`

### 7. Configure the frontend
Open a **new terminal window** (keep the backend running):
```
cd ai-payment-dashboard/frontend
cp .env.example .env
```
Open `.env` and fill in the `VITE_FIREBASE_*` values from step 3.4, and set
`VITE_RAZORPAY_KEY_ID` to the same Key Id used in the backend.

Then install and run:
```
npm install
npm run dev
```
You should see a local URL like `http://localhost:5173` — open it in your browser.

### 8. Try it out
1. Click **Continue with Google** and sign in.
2. Go to **Add Money**, enter an amount, click **Proceed to Pay**.
3. In the Razorpay test popup, use test card `4111 1111 1111 1111`, any future expiry date,
   any CVV — or pick UPI and use `success@razorpay` as the VPA.
4. Watch the transaction appear instantly on the Dashboard, and check **Analytics** and
   **Budgets** as you add more transactions.
5. Try **Send Money** with an unusually large amount — Claude will likely flag it as an
   anomaly, and a red banner will appear on the Dashboard.

---

## Notes
- This runs in **Razorpay test mode** — no real money moves. Switch to live keys only after
  Razorpay activates your account for production.
- Keep `backend/.env` and `frontend/.env` private — never commit them (already covered by
  `.gitignore`).
- If anomaly detection or payments fail, check the backend terminal for error logs — most
  issues are missing/incorrect `.env` values.
