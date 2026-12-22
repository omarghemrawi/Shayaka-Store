import React from "react";
import { FaArrowLeft } from "react-icons/fa";
import "./OrderSummary.css";

const OrderSummary = ({ products, viewCase }) => {
  // Calculate order values
  const subtotal = products.reduce(
    (total, product) => total + product.price * product.quantity,
    0,
  );

  const totalQuantity = products.reduce(
    (total, product) => total + product.quantity,
    0,
  );

  const total = subtotal + (viewCase === "checkout" ? 3 : 0);

  return (
    <div
      className="order-summary"
      {...(viewCase === "checkout"
        ? { style: { marginTop: "50px", alignSelf: "start" } }
        : {})}
    >
      <h2>Order Summary</h2>

      <div className="summary-item">
        {/* Subtotal */}
        <div className="summary-row">
          <span>Subtotal ({totalQuantity})</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>

        {/* Delivery Fee */}
        {viewCase === "checkout" && (
          <div className="summary-row">
            <span>Delivery fee</span>
            <span>$3.00</span>
          </div>
        )}

        {/* Total */}
        <div className="summary-row total-price">
          <span>Total</span>
          <span>${total.toFixed(2)}</span>
        </div>

        {/* Checkout Button */}
        <button
          className="checkout-btn"
          onClick={() => {
            window.location.href =
              viewCase === "checkout" ? "/payment" : "/checkout";
          }}
        >
          {viewCase === "checkout" ? "Proceed to Payment" : "Confirm Order"}
        </button>

        {/* Continue Shopping */}
        <button
          className="continue-shopping-btn"
          onClick={() => {
            window.history.back();
          }}
        >
          <FaArrowLeft /> Continue Shopping
        </button>
      </div>
    </div>
  );
};

export default OrderSummary;
