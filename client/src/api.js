const BASE = "http://localhost:5000";

export async function fetchJSON(path) {
  const res = await fetch(`${BASE}${path}`);
  return res.json();
}

export async function postJSON(path, body) {
  const res = await fetch(`${BASE}${path}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body)
  });
  return res.json();
}
