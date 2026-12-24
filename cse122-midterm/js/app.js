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





