export async function GetProduct(endpoint, options) {
    try {
        const response = await fetch(
            `https://dummyjson.com${endpoint}`,
            options
        );

        if (!response.ok) {
            throw new Error("Product not found from API");
        }

        return await response.json();

    } catch (error) {
        throw error;
    }
}