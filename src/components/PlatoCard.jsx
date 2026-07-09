import { useState } from "react";

function PlatoCard({
    plato,
    agregarPrecio,
    cambiarDisponibilidad,
    eliminarPlato,
}) {
    const [precio, setPrecio] = useState(plato.precio);

    const guardarPrecio = () => {
        agregarPrecio(plato.idMeal, precio);
    };

    return (
        <article className="plato-card">
            <img
                src={plato.strMealThumb}
                alt={plato.strMeal}
                className="plato-img"
            />

            <h2>{plato.strMeal}</h2>

            <p>
                <strong>Precio:</strong> $
                {plato.precio.toLocaleString("es-CL")}
            </p>

            <p>
                <strong>Estado:</strong>{" "}
                {plato.disponible ? "Disponible" : "No disponible"}
            </p>

            <input
                type="number"
                min="0"
                value={precio}
                onChange={(e) => setPrecio(e.target.value)}
                placeholder="Ingrese precio"
            />

            <div className="botones-card">
                <button onClick={guardarPrecio}>
                    Guardar Precio
                </button>

                <button
                    onClick={() =>
                        cambiarDisponibilidad(plato.idMeal)
                    }
                >
                    {plato.disponible
                        ? "Deshabilitar"
                        : "Habilitar"}
                </button>

                <button
                    onClick={() => eliminarPlato(plato.idMeal)}
                >
                    Eliminar
                </button>
            </div>
        </article>
    );
}

export default PlatoCard;