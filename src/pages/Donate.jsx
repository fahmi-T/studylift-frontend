import React, { useState } from "react";
import Swal from "sweetalert2";
import api from "../services/allAPIs";
import "../css/donate.css";

import {
  CardElement,
  Elements,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";

import { stripe } from "../stripe";

/* =======================
   Donation Form Component
======================= */
function DonationForm() {
  const stripeInstance = useStripe();
  const elements = useElements();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [amount, setAmount] = useState(100);
  const [cardComplete, setCardComplete] = useState(false);
const [isProcessing, setIsProcessing] = useState(false);

  /* =======================
     Stripe Payment Logic
  ======================= */
  const processPayment = async () => {
  if (!stripeInstance || !elements || isProcessing) return;

  setIsProcessing(true);

  Swal.fire({
    title: "Processing Payment...",
    allowOutsideClick: false,
    didOpen: () => Swal.showLoading(),
  });

  try {
    const { clientSecret } = await api.createPaymentIntent(amount * 100);

    const cardElement = elements.getElement(CardElement);

    const result = await stripeInstance.confirmCardPayment(clientSecret, {
      payment_method: {
        card: cardElement,
        billing_details: { name, email },
      },
    });

    if (result.error) throw new Error(result.error.message);

    if (result.paymentIntent.status === "succeeded") {
      await api.createDonation({
        name: name.trim(),
        email: email.trim(),
        amount: Number(amount),
        paymentIntentId: result.paymentIntent.id,
      });

      Swal.fire(
        "Payment Successful 🎉",
        `Your donation of ₹${amount} was successful.`,
        "success"
      );

      // Reset
      setName("");
      setEmail("");
      setAmount(100);
      cardElement.clear();
    }
  } catch (error) {
    Swal.fire(
      "Payment Failed ❌",
      error.message || "Something went wrong",
      "error"
    );
  } finally {
    setIsProcessing(false);
  }
};


  /* =======================
     Form Submit
  ======================= */
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim()) {
      Swal.fire("Invalid Name", "Please enter your name", "error");
      return;
    }

    if (!e.target.checkValidity()) {
      Swal.fire("Invalid Email", "Please enter a valid email", "error");
      return;
    }

    if (!cardComplete) {
      Swal.fire(
        "Invalid Card",
        "Please enter complete card details",
        "error"
      );
      return;
    }

    processPayment();
  };

  /* =======================
     JSX
  ======================= */
  return (
    <div className="donations">
      <div className="container">
        <div className="donate">
          <div className="row align-items-center">

            <div className="col-lg-7">
              <div className="donate-content">
                <p>Donate Now</p>
                <h2>Let's donate to needy people for better lives</h2>
                <p>
                  Your contribution helps students continue their education
                  and build a better future.
                </p>
              </div>
            </div>

            <div className="col-lg-5">
              <div className="donate-form">
                <form onSubmit={handleSubmit} noValidate>

                  <input
                    type="text"
                    className="form-control mb-3"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />

                  <input
                    type="email"
                    className="form-control mb-3"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />

                  <div className="btn-group w-100 mb-3">
                    {[100, 500, 1000].map((amt) => (
                      <button
                        type="button"
                        key={amt}
                        className={`btn btn-outline-warning ${
                          amount === amt ? "active" : ""
                        }`}
                        onClick={() => setAmount(amt)}
                      >
                        ₹{amt}
                      </button>
                    ))}
                  </div>

                  <div className="mb-3 p-3 border rounded">
                    <CardElement
                      options={{
                        hidePostalCode: true,
                        style: {
                          base: {
                            fontSize: "16px",
                          },
                        },
                      }}
                      onChange={(e) => setCardComplete(e.complete)}
                    />
                  </div>

                  <button
  type="submit"
  className="btn btn-custom w-100"
  disabled={!stripeInstance || !cardComplete || isProcessing}
>
  {isProcessing ? "Processing..." : "Donate Now"}
</button>


                </form>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}

/* =======================
   Wrapper with Elements
======================= */
export default function Donation() {
  return (
    <Elements stripe={stripe}>
      <DonationForm />
    </Elements>
  );
}
