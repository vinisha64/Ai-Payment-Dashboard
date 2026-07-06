const admin = require("firebase-admin");
require("dotenv").config();

let initialized = false;

function initFirebaseAdmin() {
  if (initialized) return admin;

  try {
    const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
    });
    initialized = true;
    console.log("✅ Firebase Admin initialized");
  } catch (err) {
    console.error(
      "⚠️  Firebase Admin NOT initialized. Auth verification will fail until FIREBASE_SERVICE_ACCOUNT is set in .env"
    );
  }

  return admin;
}

module.exports = initFirebaseAdmin();
