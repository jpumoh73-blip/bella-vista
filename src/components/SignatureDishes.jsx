import "../css/SignatureDishes.css";

const dishes = [
  {
    id: 1,
    name: "Grilled Steak",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
    price: "$28",
    description:
      "Perfectly grilled premium steak served with fresh vegetables.",
  },
  {
    id: 2,
    name: "Italian Pasta",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=80",
    price: "$20",
    description:
      "Creamy homemade pasta prepared with authentic Italian ingredients.",
  },
  {
    id: 3,
    name: "Classic Burger",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80",
    price: "$18",
    description:
      "Juicy beef burger with melted cheese and crispy fries.",
  },
  {
    id: 4,
    name: "Chocolate Dessert",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80",
    price: "$12",
    description:
      "Rich chocolate dessert topped with fresh berries and cream.",
  },
];

export default function SignatureDishes() {
  return (
    <section className="signature-dishes">
      <h2>Signature Dishes</h2>

      <p>
        Discover some of our chef's favorite creations, prepared with fresh
        ingredients and exceptional attention to detail.
      </p>

      <div className="dishes-grid">
        {dishes.map((dish) => (
          <div className="dish-card" key={dish.id}>
            <img src={dish.image} alt={dish.name} />

            <div className="dish-info">
              <h3>{dish.name}</h3>

              <p>{dish.description}</p>

              <div className="dish-footer">
                <span className="price">{dish.price}</span>

                <button className="order-btn">
                  Order Now
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}