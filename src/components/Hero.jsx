import "../css/Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>
          Welcome to <span>Bella Vista</span>
        </h1>

        <p>
          Experience exceptional cuisine, elegant surroundings, and unforgettable
          moments. Every dish is crafted with passion using the freshest
          ingredients.
        </p>

        <div className="hero-buttons">
          <a href="/menu" className="hero-btn primary">
            View Menu
          </a>

          <a href="/contact" className="hero-btn secondary">
            Book a Table
          </a>
        </div>
      </div>
    </section>
  );
}