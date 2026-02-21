import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../../styles/subscription.css";

const plans = [
  { label: "1 Minute (Test)", value: 1, price: 1, minutes: 1 },
  { label: "5 Days", value: 5, price: 5, minutes: 5 * 24 * 60 },
  { label: "10 Days", value: 10, price: 9, minutes: 10 * 24 * 60 }
];

const Subscription = () => {
  const [selectedPlan, setSelectedPlan] = useState(plans[0]);
  const navigate = useNavigate();

  const handleSubscribe = () => {
    navigate("/payment", { state: { plan: selectedPlan } });
  };

  return (
    <div className="subscription-container">
      <div className="subscription-banner">
        <h1>Get <span>Premium</span> Access</h1>
        <p>Unlock all premium articles and enjoy unlimited posting</p>
      </div>

      <div className="subscription-form-box">
        <h2>Choose Your Plan</h2>

        <div className="form-group">
          <label style={{ display: "block", fontWeight: "600", marginBottom: "8px" }}>
            Subscription Period
          </label>
          <select
            style={{
              width: "100%", padding: "10px 14px", border: "1px solid #ccc",
              borderRadius: "6px", fontSize: "15px", outline: "none"
            }}
            onChange={e => setSelectedPlan(plans[parseInt(e.target.value)])}
          >
            {plans.map((plan, index) => (
              <option key={plan.value} value={index}>{plan.label}</option>
            ))}
          </select>
        </div>

        <div className="price-display">
          ${selectedPlan.price} <span>/period</span>
        </div>

        <button
          className="pay-btn"
          style={{ marginTop: "10px" }}
          onClick={handleSubscribe}
        >
          Subscribe Now
        </button>
      </div>
    </div>
  );
};

export default Subscription;