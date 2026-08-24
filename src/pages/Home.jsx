import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="home-hero">

        <h1>Everything you need, all in one place.</h1>

        <p>
          Shop your everyday essentials with MiniMart.
        </p>

        <button onClick={() => navigate("/products")}>
          Shop Now
        </button>

      </section>


      {/* Category Section */}
      <section className="home-categories">

        <h2>Shop by Category</h2>

        <div className="category-container">

          <div className="category-card">
            <span>🥦</span>
            <h3>Groceries</h3>
          </div>

          <div className="category-card">
            <span>🥛</span>
            <h3>Dairy</h3>
          </div>

          <div className="category-card">
            <span>🍪</span>
            <h3>Snacks</h3>
          </div>

          <div className="category-card">
            <span>🧴</span>
            <h3>Personal Care</h3>
          </div>

        </div>

      </section>
<footer className="home-footer">

  <div className="footer-section">
    <h3>Customer Support</h3>
    <p>Help Center</p>
    <p>Contact Us</p>
    <p>Delivery Information</p>
    <p>Return & Refund</p>
  </div>

  <div className="footer-section">
    <h3>About MiniMart</h3>
    <p>About Us</p>
    <p>Our Services</p>
    <p>Privacy Policy</p>
    <p>Terms & Conditions</p>
  </div>

  <div className="footer-section">
    <h3>Contact</h3>
    <p>📞 +91 98765 43210</p>
    <p>✉ support@minimart.com</p>
    <p>📍 Madurai, Tamil Nadu</p>
  </div>

  <div className="footer-bottom">
    <p>© 2026 MiniMart. All rights reserved.</p>
  </div>

</footer>
    </div>
  );
}

export default Home;