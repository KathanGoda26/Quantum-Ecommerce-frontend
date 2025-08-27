export const addToCart = (product) => {
  const cartKey = "quantum_cart";
  const totalKey = "quantum_total";
  const cartItems = JSON.parse(localStorage.getItem(cartKey)) || [];

  const existingIndex = cartItems.findIndex((item) => item.productId === product.productId);

  if (existingIndex !== -1) {
    cartItems[existingIndex].quantity += 1;
  } else {
    cartItems.push({ ...product, quantity: 1 });
  }

  localStorage.setItem(cartKey, JSON.stringify(cartItems));

  const total = cartItems.reduce((sum, item) => sum + Number(item.price) * Number(item.quantity || 1), 0);
  localStorage.setItem(totalKey, total.toString());

  window.dispatchEvent(new Event("cartUpdated"));
};
