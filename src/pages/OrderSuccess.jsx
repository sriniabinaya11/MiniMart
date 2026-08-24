import { useNavigate } from "react-router-dom";

import "./OrderSuccess.css";

function OrderSuccess() {

  const navigate = useNavigate();

  return (
    <div className="success-page">

      <div className="success-card">

        {/* Success Icon */}
        <div className="success-icon">
          ✓
        </div>

        {/* Main Message */}
        <h1>Order Successfully Placed!</h1>

        <p className="thank-you">
          Thank you for shopping with MiniMart.
        </p>

        <p className="success-message">
          Your order has been confirmed and will be
          delivered to your address soon.
        </p>

        {/* Order Status */}
        <div className="order-info">

          <span>Order Status</span>

          <strong>
            Confirmed ✓
          </strong>

        </div>

        {/* Continue Shopping */}
        <button
          className="continue-btn"
          onClick={() => navigate("/products")}
        >
          Continue Shopping
        </button>

      </div>

    </div>
  );
}

export default OrderSuccess;