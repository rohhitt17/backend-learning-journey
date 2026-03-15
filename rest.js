 let cart = [];
let count = 0;
function add(item) {
    const data = item.split(",");
    const name = data[0];
    const price = parseFloat(data[1]);
    const product = {
        name: name,
        price: price
    };
    cart.push(product);
    count++;
    document.getElementById("count").textContent = count;
    console.log(cart);
}