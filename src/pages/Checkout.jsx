import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import "./Checkout.css";

function Checkout() {

  const navigate = useNavigate();

  const [cart, setCart] = useState([]);

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [payment, setPayment] = useState("Cash on Delivery");

  useEffect(() => {

    const savedCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    setCart(savedCart);

  }, []);

  const total = cart.reduce(
    (sum, item) =>
      sum + item.price * item.quantity,
    0
  );

  const placeOrder = () => {

    // Check delivery details
    if (!name || !phone || !address) {
      alert("Please fill all delivery details.");
      return;
    }

    // Clear cart
    localStorage.removeItem("cart");

    // Go to Order Success page
    navigate("/order-success");

  };

  return (
    <div className="checkout-page">

      {/* Header */}
      <div className="checkout-header">
        <h1>Checkout</h1>
        <p>Complete your order</p>
      </div>


      <div className="checkout-container">

        {/* LEFT SIDE */}
        <div className="checkout-left">

          {/* Delivery Details */}
          <div className="checkout-card">

            <h2>Delivery Details</h2>

            <div className="form-group">
              <label>Name</label>

              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
              />
            </div>


            <div className="form-group">
              <label>Phone Number</label>

              <input
                type="tel"
                placeholder="Enter your phone number"
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value)
                }
              />
            </div>


            <div className="form-group">
              <label>Delivery Address</label>

              <textarea
                placeholder="Enter your complete delivery address"
                value={address}
                onChange={(e) =>
                  setAddress(e.target.value)
                }
              />
            </div>

          </div>


          {/* Payment */}
          <div className="checkout-card">

            <h2>Payment Method</h2>

            <div className="payment-options">

              <label>
                <input
                  type="radio"
                  name="payment"
                  value="Cash on Delivery"
                  checked={
                    payment === "Cash on Delivery"
                  }
                  onChange={(e) =>
                    setPayment(e.target.value)
                  }
                />
                Cash on Delivery
              </label>


              <label>
                <input
                  type="radio"
                  name="payment"
                  value="UPI"
                  checked={payment === "UPI"}
                  onChange={(e) =>
                    setPayment(e.target.value)
                  }
                />
                UPI
              </label>


              <label>
                <input
                  type="radio"
                  name="payment"
                  value="Credit / Debit Card"
                  checked={
                    payment === "Credit / Debit Card"
                  }
                  onChange={(e) =>
                    setPayment(e.target.value)
                  }
                />
                Credit / Debit Card
              </label>

            </div>

          </div>

        </div>


        {/* RIGHT SIDE */}
        <div className="checkout-right">

          <div className="summary-card">

            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Items</span>

              <strong>
                {cart.reduce(
                  (sum, item) =>
                    sum + item.quantity,
                  0
                )}
              </strong>
            </div>


            <div className="summary-row">
              <span>Subtotal</span>

              <strong>₹{total}</strong>
            </div>


            <div className="summary-row">
              <span>Shipping</span>

              <strong>Free</strong>
            </div>


            <hr />


            <div className="total-row">
              <span>Total</span>

              <strong>₹{total}</strong>
            </div>


            <button
              className="place-order-btn"
              onClick={placeOrder}
            >
              Place Order
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Checkout;