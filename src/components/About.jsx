import "../css/About.css";

export default function About() {
  return (
    <section className="about">
      <div className="about-container">

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80"
            alt="Bella Vista Restaurant"
          />
        </div>

        <div className="about-content">
          <h2>About Bella Vista</h2>

          <h4>Where Every Meal Becomes a Memory</h4>

          <p>
            At Bella Vista, we believe dining is more than just eating—it is an
            unforgettable experience. Every dish is prepared with fresh
            ingredients, creativity, and passion by our talented chefs.
          </p>

          <p>
            Whether you're celebrating a special occasion or enjoying a quiet
            dinner, our elegant atmosphere and exceptional service ensure every
            visit is memorable.
          </p>

          <a href="/menu" className="about-btn">
            Explore Our Menu
          </a>
        </div>

      </div>
    </section>
  );
}