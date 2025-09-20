// Redirect to Payment Page with Address
document.getElementById("orderForm").onsubmit = function(event) {
  event.preventDefault();
  const address = document.getElementById("address").value;
  localStorage.setItem("address", address);
  window.location.href = "payment.html";
};

// Load Address and Product Information on Payment Page
window.onload = function() {
  if (window.location.pathname.endsWith("payment.html")) {
    document.getElementById("displayAddress").innerText = localStorage.getItem("address");
  }
};

// Function to Place Order and Redirect to Confirmation Page
function placeOrder() {
  alert("Order has been placed successfully!");
  window.location.href = "confirmation.html";
}
