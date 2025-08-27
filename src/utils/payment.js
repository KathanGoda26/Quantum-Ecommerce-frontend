export const handleRazorpay = ({ amount, customer, orderId, onSuccess }) => {
  const options = {
    key: process.env.REACT_APP_RAZORPAY_KEY,
    amount: amount * 100,
    currency: "INR",
    name: "Quantum Store",
    description: "Order Payment",
    order_id: orderId,
    handler: function (response) {
      if (onSuccess) {
        onSuccess(response);
      }
    },
    prefill: {
      name: customer.name,
      email: customer.email,
      contact: customer.phone,
    },
    notes: {
      address: customer.address,
    },
    theme: {
      color: "#6366f1",
    },
  };

  const razorpay = new window.Razorpay(options);
  razorpay.open();
};
