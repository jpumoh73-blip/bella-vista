import "../css/Menu.css";

function Menu() {
  const menuItems = [
    {
      id: 1,
      name: "Premium Ribeye Steak",
      price: "$38",
      image: "/images/ribeye-steak.jpg",
    },
    {
      id: 2,
      name: "CreamySeafood Pasta",
      price: "$26",
      image: "/images/seafood-pasta.jpg",
    },
    {
      id: 3,
      name: "Bella Vista Wagyu Burger",
      price: "$22",
      image: "/images/wagyu-burger.jpg",
    },
    {
      id: 4,
      name: "Grilled Salmon",
      price: "$30",
      image: "/images/grilled-salmon.jpg",
    },
    {
      id: 5,
      name:"Margherita Pizza",
      price: "$20",
      image: "/images/pizza.jpg",
    },
    {
      id: 6,
      name: "Chocolate Lava Cake",
      price: "$12",
      image:"/images/lava-cake.jpg",
    },
  ];

  return (
    <section className="menu-page">
      <h1>Our Menu</h1>

      <div className="menu-grid">
        {menuItems.map((item) => (
          <div key={item.id} className="menu-card">
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
            <p>{item.price}</p>
            <button>Order Now</button>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Menu;