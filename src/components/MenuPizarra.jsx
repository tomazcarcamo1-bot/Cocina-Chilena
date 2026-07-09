import PlatoCard from "./PlatoCard";

function MenuPizarra({
    menu,
    agregarPrecio,
    cambiarDisponibilidad,
    eliminarPlato,
}) {
    return (
        <section className="menu-pizarra">
            {menu.map((plato) => (
                <PlatoCard
                    key={plato.idMeal}
                    plato={plato}
                    agregarPrecio={agregarPrecio}
                    cambiarDisponibilidad={cambiarDisponibilidad}
                    eliminarPlato={eliminarPlato}
                />
            ))}
        </section>
    );
}

export default MenuPizarra;