export async function fetchWithAuth(url: string, options: any = {}) {
  const token = localStorage.getItem("accessToken");

  const res = await fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: `Bearer ${token}`,
    },
  });

  if (res.status === 401) {
    localStorage.removeItem("accessToken");
    window.location.href = "/login"; // force redirect
  }

  return res;
}