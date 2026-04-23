


const BASE_URL = "http://localhost:8080"

export async function fetchBooks() {
  const token = localStorage.getItem("accessToken");

  const res = await fetch("http://localhost:8080/api/v1/books/all", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
  });

  if (!res.ok) {
    throw new Error(`HTTP error ${res.status}`);
  }

  return await res.json();
}