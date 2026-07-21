import "../css/Gallery.css";

const images = [
  {
    id: 1,
    title: "Luxury Dining",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 2,
    title: "Signature Steak",
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 3,
    title: "Fresh Pasta",
    image:
      "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: 4,
    title: "Delicious Desserts",
    image:
      "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=900&q=80",
  },
];

export default function Gallery() {
  return (
    <section className="gallery">
      <h2>Our Gallery</h2>

      <p>
        Take a look at our beautiful restaurant and some of our most popular
        dishes.
      </p>

      <div className="gallery-grid">
        {images.map((item) => (
          <div className="gallery-card" key={item.id}>
            <img src={item.image} alt={item.title} />

            <div className="gallery-overlay">
              <h3>{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}