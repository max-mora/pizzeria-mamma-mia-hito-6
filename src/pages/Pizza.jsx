import { useParams } from "react-router-dom";
import { useContext } from "react";
import { PizzaContext } from "../context/PizzaContext";

const Pizza = () => {
  const { id } = useParams();
  const { getPizzaById, loading } = useContext(PizzaContext);

  if (loading) return <p className="text-center mt-5">Cargando...</p>;

  const pizza = getPizzaById(id);

  if (!pizza) return <p className="text-center mt-5">Pizza no encontrada</p>;

  return (
    <div className="container my-5 text-center">
      <h1 className="text-capitalize mb-4">{pizza.name}</h1>

      <img
        src={pizza.img}
        alt={pizza.name}
        className="img-fluid rounded mb-4"
      />

      <p className="mb-3">{pizza.desc}</p>

      <h5>Ingredientes:</h5>
      <ul className="list-unstyled">
        {pizza.ingredients.map((ing, i) => (
          <li key={i}>🍕 {ing}</li>
        ))}
      </ul>

      <h3 className="mt-4">Precio: ${pizza.price}</h3>
    </div>
  );
};

export default Pizza;

