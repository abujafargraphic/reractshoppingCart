
export async function getData(endpoint, options = {}) {
  const response = await fetch(
    `https://dummyjson.com${endpoint}`,
    options
  );

  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }

  return await response.json();
}
