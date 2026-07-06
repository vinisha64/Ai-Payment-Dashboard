const API_URL = import.meta.env.VITE_API_URL;

export async function createOrder(token, amount) {
  const res = await fetch(`${API_URL}/api/payment/create-order`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ amount }),
  });

  if (!res.ok) throw new Error("Failed to create order");
  return res.json();
}

export async function verifyPayment(token, verificationPayload) {
  const res = await fetch(`${API_URL}/api/payment/verify`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(verificationPayload),
  });

  if (!res.ok) throw new Error("Payment verification request failed");
  return res.json();
}

// Loads the Razorpay checkout.js script once and caches the promise
let razorpayScriptPromise = null;
export function loadRazorpayScript() {
  if (razorpayScriptPromise) return razorpayScriptPromise;
  razorpayScriptPromise = new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
  return razorpayScriptPromise;
}
