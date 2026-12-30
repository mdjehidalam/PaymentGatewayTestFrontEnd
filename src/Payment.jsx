
import { useState } from "react";
import axios from "axios";
import { BASE_URL } from "./api";
import PaymentReceipt from "./PaymentReceipt";

const Payment = () => {
    const [loading, setLoading] = useState(false);
    const [verify, setVerify] = useState(false);
    const [paymentId, setPaymentId] = useState("");
    const [input, setInput] = useState({
        amount: 100,
        currency: "INR"
    })

    function handleInput(e) {
        const { name, value } = e.target;

        setInput(prev => ({
            ...prev,
            [name]: value
        }));
    }
    const handlePayment = async () => {
        try {
            setLoading(true);

            // 1. Create Razorpay order
            const { data } = await axios.post(
                `${BASE_URL}/init`,
                {
                    amount: input.amount,
                    currency: input.currency
                }
            );
            if (data) {
                var options = {
                    "key": data.KeyId, // Enter the Key ID generated from the Dashboard
                    "amount": data.amount, // Amount is in currency subunits. 
                    "currency": data.currency,
                    "name": "E-Shopping Store",
                    "description": "Online payment processing",
                    "image": "data:image/png;base64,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",
                    "order_id": data.razorpayOrderId, //This is a sample Order ID. Pass the `id` obtained in the response of Step 1
                    modal: {
                        backdropclose: false,
                        escape: true,
                        handleback: true,
                        confirm_close: true,

                        ondismiss: () => {
                            console.log("Checkout dismissed");
                            setLoading(false);
                        }
                    },
                    width: "600px",
                    height: "700px",
                    "handler": async function (response) {
                        setPaymentId(response.razorpay_payment_id);
                        setVerify(true)
                        var obj = {
                            razorpay_payment_id: response.razorpay_payment_id,
                            razorpay_order_id: response.razorpayOrderId,
                            razorpay_signature: response.razorpay_signature
                        }
                        var verifyRespose;
                        try {
                            verifyRespose = await axios.post(
                                 `${BASE_URL}/verify`,
                                obj)
                        } catch (error) {
                            console.log(error);
                        } finally {
                            setVerify(false);
                        }

                    },

                    "theme": {
                        "color": "#3399cc"
                    }


                };

                var rzp1 = new window.Razorpay(options);
                rzp1.open();

            }



        } catch (error) {
            console.error("Payment initialization error:", error);
            alert("Something went wrong!");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div>
                <div style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "15px",
                    width: "300px",
                    margin: "20px 0"
                }}>
                    <label htmlFor="amount" style={{
                        fontWeight: "600",
                        fontSize: "14px",
                        color: "#333"
                    }}>
                        Enter Amount
                    </label>

                    <input
                        type="text"
                        onChange={handleInput}
                        value={input.amount}
                        name="amount"
                        id="amount"
                        placeholder="Enter Amount"
                        style={{
                            padding: "12px 15px",
                            border: "1px solid #ccc",
                            borderRadius: "8px",
                            outline: "none",
                            fontSize: "15px",
                            width: "100%",
                            boxSizing: "border-box"
                        }}
                    />

                    <label htmlFor="currency" style={{
                        fontWeight: "600",
                        fontSize: "14px",
                        color: "#333"
                    }}>
                        Select Currency
                    </label>

                    <select
                        name="currency"
                        id="currency"
                        value={input.currency}
                        onChange={handleInput}
                        style={{
                            padding: "12px 15px",
                            border: "1px solid #ccc",
                            borderRadius: "8px",
                            outline: "none",
                            fontSize: "15px",
                            backgroundColor: "#fff",
                            cursor: "pointer",
                            width: "100%",
                            boxSizing: "border-box"
                        }}
                    >
                        <option value="INR">INR - Indian Rupee</option>
                        <option value="USD">USD - US Dollar</option>
                        <option value="EUR">EUR - Euro</option>
                    </select>
                </div>
                <button
                    onClick={handlePayment}
                    disabled={loading}
                    style={{
                        width: "200px",
                        height: "50px",
                        padding: "12px 20px",
                        border: "none",
                        borderRadius: "10px",
                        backgroundColor: "#2563eb",
                        color: "#ffffff",
                        fontSize: "16px",
                        fontWeight: "600",
                        cursor: loading ? "not-allowed" : "pointer"
                    }}
                >
                    {loading ? "Processing..." : "Pay Now"}
                </button>
            </div>
            {
                verify && <p>verifying payment...</p>
            }
            {
                paymentId != "" && <PaymentReceipt paymentId={paymentId} ></PaymentReceipt>
            }



        </>

    );
};

export default Payment;
