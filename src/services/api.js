const API_URL = "https://www.themealdb.com/api/json/v1/1/filter.php?a=Chile";

export async function obtenerPlatos() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("No se pudo obtener el menú.");
        }

        const data = await response.json();

        if (!data.meals) {
            return [];
        }

        // Transformación (Mapping)
        return data.meals.map((plato) => ({
            idMeal: plato.idMeal,
            strMeal: plato.strMeal,
            strMealThumb: plato.strMealThumb,
            precio: 0,
            disponible: true,
        }));
    } catch (error) {
        console.error("Error al consumir la API:", error);
        throw error;
    }
}