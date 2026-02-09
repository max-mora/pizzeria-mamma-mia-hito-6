import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

const Pizza = () => {
  const { id } = useParams();
  const [pizza, setPizza] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5000/api/pizzas/${id}`)
      .then(res => res.json())
      .then(data => setPizza(data));
  }, [id]);

  if (!pizza) return <p className="text-center mt-5">Cargando...</p>;

  return (
    <div className="container my-5 text-center">
      <h1 className="text-capitalize mb-4">{pizza.name}</h1>
      <img src={pizza.img} className="img-fluid mb-4" />

      <p>{pizza.desc}</p>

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


