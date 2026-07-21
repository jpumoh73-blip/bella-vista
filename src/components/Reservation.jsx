import "../css/Reservation.css";

export default function Reservation() {
  return (
    <section className="reservation">
      <div className="reservation-container">

        <div className="reservation-content">
          <h2>Reserve Your Table</h2>

          <p>
            Enjoy an unforgettable dining experience at Bella Vista.
            Reserve your table today and let us make your visit truly
            special.
          </p>
        </div>

        <div className="reservation-form">
          <form>
            <input
              type="text"
              placeholder="Full Name"
            />

            <input
              type="email"
              placeholder="Email Address"
            />

            <input
              type="tel"
              placeholder="Phone Number"
            />

            <input
              type="date"
            />

            <input
              type="time"
            />

            <textarea
              placeholder="Special Requests"
            ></textarea>

            <button type="submit">
              Book Now
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}