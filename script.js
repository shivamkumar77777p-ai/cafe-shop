document.getElementById("orderForm").addEventListener("submit", placeOrder);

async function placeOrder(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const item = document.getElementById("item").value;
  const paymentMethod = document.querySelector('input[name="payment"]:checked').value;

  let price = 0;
  if (item === "Masala Chai") price = 40;
  else if (item === "Cold Coffee") price = 80;
  else if (item === "Samosa") price = 30;
  else if (item === "Paneer Roll") price = 120;
  else price = 50;

  const order = { name, item, price, paymentMethod };

  if (paymentMethod === "UPI") {
    document.getElementById("upiSection").style.display = "block";
    generateUPI(price);
  }

  // Save for confirmation page
  localStorage.setItem("orderConfirm", JSON.stringify(order));

  // Redirect after 3 sec
  setTimeout(() => { window.location.href = "confirm.html"; }, 3000);
}

function generateUPI(amount) {
  const upiId = "mycafe@upi"; // change to your UPI ID
  const name = "Cafe Delight";
  const upiLink = `upi://pay?pa=${upiId}&pn=${name}&am=${amount}&cu=INR`;

  QRCode.toCanvas(document.getElementById("upiQR"), upiLink, (error) => {
    if (error) console.error(error);
  });
}
