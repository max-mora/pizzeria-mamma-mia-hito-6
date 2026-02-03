import { useContext } from "react";
import { PizzaContext } from "../context/PizzaContext";
import { CartContext } from "../context/CartContext";

const Home = () => {
  const { pizzas, loading } = useContext(PizzaContext);
  const { addToCart } = useContext(CartContext);

  if (loading) return <p className="text-center mt-5">Cargando pizzas...</p>;

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">🍕 Pizzería Mamma Mía</h1>

      <div className="row">
        {pizzas.map((pizza) => (
          <div key={pizza.id} className="col-md-4 mb-4">
            <div className="card h-100 text-center">
              <img
                src={pizza.img}
                className="card-img-top"
                alt={pizza.name}
              />

              <div className="card-body">
                <h5 className="text-capitalize">{pizza.name}</h5>
                <p className="fw-bold">${pizza.price}</p>

                <button
                  className="btn btn-dark"
                  onClick={() => addToCart(pizza)}
                >
                  Añadir 🛒
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;


