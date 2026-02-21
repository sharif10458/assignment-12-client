import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import { useLocation } from "react-router-dom";
import CheckoutForm from "./CheckoutForm";
import "../../styles/subscription.css";

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PK);

const Payment = () => {
  const location = useLocation();
  const plan = location.state?.plan;

  return (
    <div className="payment-container">
      <div className="payment-box">
        <h2>Complete Payment</h2>
        <p style={{ textAlign: "center", color: "#666", marginBottom: "20px" }}>
          Plan: {plan?.label} — ${plan?.price}
        </p>
        <Elements stripe={stripePromise}>
          <CheckoutForm plan={plan} />
        </Elements>
      </div>
    </div>
  );
};

export default Payment;