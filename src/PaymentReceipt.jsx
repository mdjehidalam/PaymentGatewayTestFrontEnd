
import React, { useEffect, useState } from "react";
import axios from "axios";
import { jsPDF } from "jspdf";
import { BASE_URL } from "./api";

const PaymentReceipt = ({ paymentId }) => {

    const [receipt, setReceipt] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchReceipt = async () => {
            try {
                const { data } = await axios.get(

                    `${BASE_URL}/receipt/${paymentId}`
                );

                setReceipt(data);
            } catch (error) {
                console.error("Receipt fetch failed:", error);
            } finally {
                setLoading(false);
            }
        };

        if (paymentId) fetchReceipt();
    }, [paymentId]);

    const downloadReceipt = () => {
        if (!receipt) return;

        const pdf = new jsPDF();

        pdf.setFontSize(22);
        pdf.text("PAYMENT RECEIPT", 20, 25);

        pdf.setFontSize(11);
        pdf.text("Payment Successful", 20, 40);

        pdf.line(20, 48, 190, 48);

        pdf.setFontSize(12);

        pdf.text(`Payment ID: ${receipt.paymentId}`, 20, 65);
        pdf.text(`Order ID: ${receipt.orderId}`, 20, 80);
        pdf.text(`Amount: Rs. ${receipt.amount / 100}`, 20, 95);
        pdf.text(`Currency: ${receipt.currency}`, 20, 110);
        pdf.text(`Method: ${receipt.method}`, 20, 125);
        pdf.text(`Status: ${receipt.status}`, 20, 140);

        pdf.setFontSize(10);
        pdf.text("Thank you for your purchase!", 20, 170);

        pdf.save(`receipt-${receipt.paymentId}.pdf`);
    };

    if (loading) return <p>Loading receipt...</p>;

    if (!receipt) return <p>Receipt not found.</p>;

    return (
        <div className="max-w-lg mx-auto bg-white shadow-lg rounded-xl p-8">

            <div className="text-center mb-6">
                <div className="text-green-600 text-4xl">✓</div>

                <h2 className="text-2xl font-bold">
                    Payment Successful
                </h2>

                <p className="text-gray-500">
                    Your payment has been completed.
                </p>
            </div>

            <div className="text-center mb-6">
                <h1 className="text-3xl font-bold">
                    ₹{(receipt.amount)}
                </h1>
            </div>

            <div className="space-y-4 border-t pt-5">

                <div className="flex justify-between">
                    <span>Payment ID : </span>
                    <span>{receipt.paymentId}</span>
                </div>

                <div className="flex justify-between">
                    <span>Order ID : </span>
                    <span>{receipt.orderId}</span>
                </div>

                <div className="flex justify-between">
                    <span>Currency : </span>
                    <span>{receipt.currency}</span>
                </div>

                <div className="flex justify-between">
                    <span>Method : </span>
                    <span>{receipt.method}</span>
                </div>

                <div className="flex justify-between">
                    <span>Status : </span>
                    <span className="text-green-600 font-semibold">
                        {receipt.status}
                    </span>
                </div>

            </div>

            <button
                onClick={downloadReceipt}
                className="w-full mt-8 bg-blue-600 hover:bg-blue-700
                text-white py-3 rounded-lg font-semibold"
            >
                Download Receipt PDF
            </button>

        </div>
    );
};

export default PaymentReceipt;
