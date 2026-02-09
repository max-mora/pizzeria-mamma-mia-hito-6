import { useContext } from "react";
import { PizzaContext } from "../context/PizzaContext";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";

const Home = () => {
  const { pizzas } = useContext(PizzaContext);
  const { addToCart } = useContext(CartContext);

  return (
    <div className="container my-5">
      <div className="row">
        {pizzas.map(pizza => (
          <div className="col-md-4 mb-4" key={pizza.id}>
            <div className="card h-100 text-center">
              <img src={pizza.img} className="card-img-top" />
              <div className="card-body">
                <h5 className="card-title text-capitalize">{pizza.name}</h5>
                <p>Precio: ${pizza.price}</p>

                <div className="d-flex justify-content-center gap-2">
                  <Link to={`/pizza/${pizza.id}`} className="btn btn-outline-dark">
                    Ver más 👀
                  </Link>
                  <button
                    className="btn btn-dark"
                    onClick={() => addToCart(pizza)}
                  >
                    Añadir 🛒
                  </button>
                </div>

              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;


