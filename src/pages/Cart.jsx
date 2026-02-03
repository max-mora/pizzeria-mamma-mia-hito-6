import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { cart, increase, decrease, removeFromCart, total } =
    useContext(CartContext);

  return (
    <div className="container mt-5">
      <h2>🛒 Carrito</h2>

      {cart.length === 0 ? (
        <p>El carrito está vacío</p>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              className="d-flex justify-content-between align-items-center border-bottom py-3"
            >
              <div>
                <h5 className="text-capitalize">{item.name}</h5>
                <p>${item.price}</p>
              </div>

              <div className="d-flex align-items-center gap-2">
                <button
                  className="btn btn-outline-dark"
                  onClick={() => decrease(item.id)}
                >
                  -
                </button>

                <span>{item.count}</span>

                <button
                  className="btn btn-outline-dark"
                  onClick={() => increase(item.id)}
                >
                  +
                </button>

                <button
                  className="btn btn-danger"
                  onClick={() => removeFromCart(item.id)}
                >
                  ✖
                </button>
              </div>
            </div>
          ))}

          <h3 className="mt-4">Total: ${total}</h3>
          <button className="btn btn-dark mt-2">Pagar</button>
        </>
      )}
    </div>
  );
};

export default Cart;

