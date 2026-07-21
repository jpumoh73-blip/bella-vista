import "../css/Testimonials.css";

const testimonials = [
  {
    id: 1,
    name: "Michael Johnson",
    role: "Food Blogger",
    image:
      "https://randomuser.me/api/portraits/men/32.jpg",
    review:
      "Bella Vista exceeded my expectations. The food was exceptional, the service was outstanding, and the atmosphere was unforgettable.",
  },
  {
    id: 2,
    name: "Sarah Williams",
    role: "Customer",
    image:
      "https://randomuser.me/api/portraits/women/44.jpg",
    review:
      "Every visit feels special. The chefs are amazing, and every dish is beautifully presented and incredibly delicious.",
  },
  {
    id: 3,
    name: "David Brown",
    role: "Restaurant Critic",
    image:
      "https://randomuser.me/api/portraits/men/68.jpg",
    review:
      "One of the finest dining experiences I've had. Bella Vista combines elegance, flavor, and excellent hospitality.",
  },
];

export default function Testimonials() {
  return (
    <section className="testimonials">
      <h2>What Our Guests Say</h2>

      <p className="section-text">
        We take pride in creating memorable dining experiences for every guest.
      </p>

      <div className="testimonial-grid">
        {testimonials.map((item) => (
          <div className="testimonial-card" key={item.id}>
            <div className="stars">★★★★★</div>

            <p>"{item.review}"</p>

            <div className="customer">
              <img src={item.image} alt={item.name} />

              <div className="customer-info">
                <h4>{item.name}</h4>
                <span>{item.role}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}