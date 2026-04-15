let total = 0;

function addToCart(price) {
    total += price;
    document.getElementById("total").innerText = total;
}

function checkout() {
    if (total === 0) {
        alert("Cart is empty!");
    } else {
        alert("Order placed! Total = ₹" + total);
        total = 0;
        document.getElementById("total").innerText = total;
    }
}