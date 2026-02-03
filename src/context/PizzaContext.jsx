import { createContext, useEffect, useState } from "react";

export const PizzaContext = createContext();

const PizzaProvider = ({ children }) => {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:5000/api/pizzas")
      .then((res) => res.json())
      .then((data) => {
        setPizzas(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error cargando pizzas:", error);
        setLoading(false);
      });
  }, []);

  const getPizzaById = (id) =>
    pizzas.find((pizza) => pizza.id === id);

  return (
    <PizzaContext.Provider
      value={{ pizzas, loading, getPizzaById }}
    >
      {children}
    </PizzaContext.Provider>
  );
};

export default PizzaProvider;
