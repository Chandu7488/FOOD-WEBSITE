function addToCart(productName, price, quantity) {
  alert(`Added ${quantity} of ${productName} to the cart for $${(price * quantity).toFixed(2)}`);
}
