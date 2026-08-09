document.getElementById("orderForm").addEventListener("submit", function(e){
e.preventDefault();

let name = document.getElementById("name").value;
let phone = document.getElementById("phone").value;
let product = document.getElementById("product").value;
let qty = document.getElementById("qty").value;

let message = `Order Details:%0AName: ${name}%0APhone: ${phone}%0AProduct: ${product}%0AQty: ${qty}`;

window.open(`https://wa.me/919455396000?text=${message}`);
});
