// Bài thi CSE122: viết JavaScript tại đây.
let cartCount = 0;
function addToCart() {
    cartCount = cartCount + 1;
     document.getElementById("cart-count").textContent = cartCount;
}

const form= document.querySelector("#register");
form.addEventListener("submit", event  =>{ 
    event.preventDefault();
    let valid=true;
    const name=document.querySelector("#name"), email=document.querySelector("#email"), tel=document.querySelector("#tel");
    document.querySelector("#nameError").textContent = name.value.trim() ? "":"Vui lòng nhập lại tên!";
    document.querySelector("#emailError").textContent=email.value && email.validity.valid ? "":"Vui lòng nhập lại email!";
    if(tel.value.length <10 )
    {
        document.querySelector("#telError").textContent="Vui lòng nhập đủ số điện thoại!";
    }
    else {
        document.querySelector("#telError").textContent="";
    }

    if(name && email && tel)
    {
        alert("Đặt hàng thành công!");
        form.reset();
    }
});

const products = [
    { name: "Cà phê sữa đá", price: 35000,image:"assets/images/item-01.jpg", quantity: 0 },
    { name: "Matcha Latte",  price: 55000,image:"assets/images/item-02.jpg", quantity: 0 },
    { name: "Bánh Tiramisu", price: 65000,image:"assets/images/item-03.jpg", quantity: 0 }
];

function addToCart(id) {
    products[id].quantity++;

    let rows = "", count = 0, total = 0;
    products.forEach(p => {
        if (p.quantity === 0) return;
        count += p.quantity;
        total += p.price * p.quantity;
        rows += `<tr>
            <td><img src="${p.image}" width="40" class="me-2" alt="">${p.name}</td>
            <td>${p.price.toLocaleString("vi-VN")} ₫</td>
            <td>${p.quantity}</td>
            <td>${(p.price * p.quantity).toLocaleString("vi-VN")} ₫</td>
        </tr>`;
    });

    document.querySelector("#cart-items").innerHTML = rows;
    document.querySelector("#cart-count").textContent = count;
    document.querySelector("#cart-total").textContent = total.toLocaleString("vi-VN") + " ₫";
}

function clearCart() {
    products.forEach(p => p.quantity = 0);
    document.querySelector("#cart-items").innerHTML = "";
    document.querySelector("#cart-count").textContent = 0;
    document.querySelector("#cart-total").textContent = "0 ₫";
}




