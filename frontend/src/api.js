const API_BASE = "http://localhost:5000/api";

async function fetchContents() {
	const res = await fetch(`${API_BASE}/contents`);
	if (!res.ok) throw new Error("Failed to fetch contents");
	return res.json();
}

async function createContent(payload) {
	const res = await fetch(`${API_BASE}/contents`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload),
	});
	if (!res.ok) throw new Error("Failed to create content");
	return res.json();
}

async function fetchUser(payload) {
  console.log('start', payload);
  const res = await fetch(`${API_BASE}/user/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  console.log('res', res);
  if (!res.ok) throw new Error("Failed to fetch User");
  return res.json();
}


async function createUser(payload) {
	const res = await fetch(`${API_BASE}/user/signup`, {
		method: "POST",
		headers: { "Content-Type": "application/json" },
		body: JSON.stringify(payload),
	});
	if (!res.ok) throw new Error("Failed to create user");
	return res.json();
}

export default { fetchContents, createContent, createUser, fetchUser };
