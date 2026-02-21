import { useState, useEffect } from "react";
import { CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Swal from "sweetalert2";
import "../../styles/subscription.css";

const CheckoutForm = ({ plan }) => {
  const stripe = useStripe();
  const elements = useElements();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [clientSecret, setClientSecret] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (plan?.price) {
      const token = localStorage.getItem("token");
      fetch("https://assignment-12-server-wk0d.onrender.com/create-payment-intent", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ price: plan.price })
      })
        .then(res => res.json())
        .then(data => setClientSecret(data.clientSecret));
    }
  }, [plan]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;
    setLoading(true);
    setError("");

    const card = elements.getElement(CardElement);

    const { error: paymentError, paymentIntent } = await stripe.confirmCardPayment(
      clientSecret,
      {
        payment_method: {
          card,
          billing_details: { email: user?.email, name: user?.displayName }
        }
      }
    );

    if (paymentError) {
      setError(paymentError.message);
      setLoading(false);
      return;
    }

    if (paymentIntent.status === "succeeded") {
      const premiumTaken = new Date(
        Date.now() + plan.minutes * 60 * 1000
      ).toISOString();

      const token = localStorage.getItem("token");
      await fetch("https://assignment-12-server-wk0d.onrender.com/users/premium", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ email: user.email, premiumTaken })
      });

      Swal.fire({
        icon: "success",
        title: "Payment Successful!",
        text: "You are now a Premium user!",
        showConfirmButton: false,
        timer: 2000
      });

      navigate("/");
    }

    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="card-element-box">
        <CardElement options={{
          style: {
            base: { fontSize: "16px", color: "#333", "::placeholder": { color: "#aaa" } },
            invalid: { color: "#e63946" }
          }
        }} />
      </div>
      {error && <p className="payment-error">{error}</p>}
      <button className="pay-btn" type="submit" disabled={!stripe || loading}>
        {loading ? "Processing..." : `Pay $${plan?.price}`}
      </button>
    </form>
  );
};

export default CheckoutForm;