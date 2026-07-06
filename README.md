# 🏦 AI Payment Dashboard

A full-stack payment dashboard combining Razorpay payments, Firebase authentication and real-time database, and Claude AI-powered fraud/anomaly detection on every transaction.


## ✨ Features

- Google Sign-In with per-user data isolation
- Add money via real Razorpay checkout (test mode) with server-side signature verification
- Simulated send-money transfers with balance checks
- Every transaction scored for anomalies by Claude AI (unusual amount, timing, merchant, frequency)
- Real-time transaction feed synced instantly across tabs/devices via Firestore
- Analytics: spend trends, income vs expense, category breakdown
- Category budgets with progress tracking and over-budget alerts
- Search, filter, and CSV export of transaction history
- Dark/light theme toggle
- Fully responsive design for desktop and mobile

## 🛠️ Tech Stack

- React 18 + Vite
- Node.js + Express
- Firebase Authentication + Cloud Firestore
- Razorpay Payment Gateway
- Anthropic Claude API
- Chart.js

## 📁 Project Structure

```text
ai-payment-dashboard/
│── backend/
│   ├── config/
│   ├── middleware/
│   ├── routes/
│   └── server.js
│── frontend/
│   ├── src/
│   └── index.html
│── firestore.rules
```

## 🚀 Getting Started

### Clone the repository

```bash
git clone https://github.com/vinisha64/Ai-Payment-Dashboard.git
```

### Navigate to the project

```bash
cd Ai-Payment-Dashboard
```

### Install dependencies

```bash
cd backend && npm install
cd ../frontend && npm install
```

### Set up environment variables

Copy `.env.example` to `.env` in both `backend` and `frontend`, then add your Razorpay keys, Anthropic API key, and Firebase credentials.

### Run the project

```bash
cd backend && npm run dev
cd frontend && npm run dev
```

Open `http://localhost:5173` in your browser.

## 📌 APIs Used

- [Razorpay API](https://razorpay.com/docs/)
- [Firebase](https://firebase.google.com/docs)
- [Anthropic Claude API](https://docs.anthropic.com)

## 🚀 Future Improvements

- Live deployment (Render/Vercel + Firebase Hosting)
- 5-day spending forecast using AI
- Multi-currency support
- Recurring payments / subscriptions
- Push notifications for flagged transactions
- Export to PDF statements

## 👩‍💻 Author

**Vinisha Sweedal Saldanha**

GitHub: https://github.com/vinisha64
