const API_URL = import.meta.env.VITE_API_URL;

export async function checkAnomaly(token, payload) {
  const res = await fetch(`${API_URL}/api/anomaly/check`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
  });

  if (!res.ok) throw new Error("Anomaly check request failed");
  return res.json();
}
