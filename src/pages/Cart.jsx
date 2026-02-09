import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { UserContext } from "../context/UserContext";

const Cart = () => {
  const { cart, increase, decrease, removeFromCart, total } =
    useContext(CartContext);
  const { token } = useContext(UserContext);

  return (
    <div className="container my-5">
      <h2>🛒 Carrito</h2>

      {cart.map(item => (
        <div key={item.id} className="d-flex justify-content-between mb-3">
          <span>{item.name}</span>
          <span>${item.price * item.count}</span>

          <div>
            <button onClick={() => decrease(item.id)}>-</button>
            <span className="mx-2">{item.count}</span>
            <button onClick={() => increase(item.id)}>+</button>
            <button onClick={() => removeFromCart(item.id)}>❌</button>
          </div>
        </div>
      ))}

      <h3>Total: ${total}</h3>

      <button className="btn btn-dark" disabled={!token}>
        Pagar
      </button>
    </div>
  );
};

export default Cart;


