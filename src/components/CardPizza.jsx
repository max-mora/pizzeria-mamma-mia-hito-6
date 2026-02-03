const CardPizza = ({ name, price, ingredients, img }) => {
  return (
    <div className="card">
      <img src={img} alt={name} />
      <h3>{name}</h3>

      <ul>
        {ingredients.map((ingredient, index) => (
          <li key={index}>🍕 {ingredient}</li>
        ))}
      </ul>

      <p><strong>Precio:</strong> ${price}</p>

      <div>
        <button>Ver más</button>
        <button>Añadir</button>
      </div>
    </div>
  );
};

export default CardPizza;
