export async function getData(endpoint, options = {}) {
  try {
    const response = await fetch(
      `https://dummyjson.com${endpoint}`,
      options
    );

    if (!response.ok) {
      throw new Error(
        `HTTP Error: ${response.status}`
      );
    }

    return await response.json();

  } catch (error) {
    console.log("API ERROR:", error);
    throw error;
  }
}