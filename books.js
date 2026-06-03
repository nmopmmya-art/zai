document.addEventListener("DOMContentLoaded", () => {
const aboutBtn = document.querySelector(".about-btn");
const aboutPage = document.querySelector(".about-page");
const backAbout = document.querySelector(".back-about");
let bookMat = document.querySelector(".book-mat");
let books = document.querySelector(".books");
let cartPage = document.querySelector(".cart-page");
let cartItems = document.querySelector(".cart-items");
let toast = document.querySelector(".toast");
let backHome = document.querySelector(".back-home");
let cartBtn = document.querySelector(".cart-btn");
let backCart = document.querySelector(".back-cart");
aboutBtn.addEventListener("click", () => {
    bookMat.style.display = "none";
    books.style.display = "none";
    aboutPage.style.display = "block";
});

backAbout.addEventListener("click", () => {
    aboutPage.style.display = "none";
    bookMat.style.display = "block";
});
let cart = JSON.parse(localStorage.getItem("cart")) || {};

// فتح السلة
cartBtn.addEventListener("click", () => {
    cartPage.classList.add("active");
    renderCart();
});

// غلق السلة
backCart.addEventListener("click", () => {
    cartPage.classList.remove("active");
});

// عرض التصنيفات
function showCategory(className){
    bookMat.style.display = "none";
    books.style.display = "block";
    cartPage.classList.remove("active");

    document.querySelectorAll(".category1, .category2, .category3, .category4")
    .forEach(el => el.style.display = "none");

    document.querySelectorAll("." + className)
    .forEach(el => el.style.display = "flex");
}

// الكروت
document.querySelectorAll(".card")[0].onclick = () => showCategory("category1");
document.querySelectorAll(".card")[1].onclick = () => showCategory("category2");
document.querySelectorAll(".card")[2].onclick = () => showCategory("category3");
document.querySelectorAll(".card")[3].onclick = () => showCategory("category4");

// الرجوع
backHome.onclick = () => {
    books.style.display = "none";
    bookMat.style.display = "block";
};
let ts = document.querySelector(".ts");

ts.addEventListener("click", () => {

    bookMat.style.display = "none";
    books.style.display = "block";

    document.querySelectorAll(
    ".category1, .category2, .category3, .category4"
    ).forEach(book => {
        book.style.display = "flex";
    });

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
// إضافة للسلة
window.addToCart = function(id, name, price){

    price = Number(price);

    if(cart[id]){
        cart[id].qty++;
    } else {
        cart[id] = { name, price, qty: 1 };
    }

    saveCart();
    renderCart();
    updateCount();
    showToast();
};

// + زيادة
window.plusItem = function(id){
    cart[id].qty++;
    saveCart();
    renderCart();
    updateCount();
};

// - نقصان
window.minusItem = function(id){
    cart[id].qty--;

    if(cart[id].qty <= 0){
        delete cart[id];
    }

    saveCart();
    renderCart();
    updateCount();
};

// حذف
window.removeItem = function(id){
    delete cart[id];
    saveCart();
    renderCart();
    updateCount();
};

// عرض السلة
function renderCart(){

    cartItems.innerHTML = "";

    let total = 0;

    Object.keys(cart).forEach(id => {

        let item = cart[id];
        let itemTotal = item.price * item.qty;
        total += itemTotal;

        cartItems.innerHTML += `
        <div class="cart-item">
            <div>
                <h4>${item.name}</h4>
                <p>${item.price} DI × ${item.qty} = <b>${itemTotal} DI</b></p>

                <div class="qty">
                    <button onclick="minusItem('${id}')">-</button>
                    <span>${item.qty}</span>
                    <button onclick="plusItem('${id}')">+</button>
                </div>
            </div>

            <button onclick="removeItem('${id}')">حذف</button>
        </div>`;
    });

    cartItems.innerHTML += `
        <h3 style="text-align:center;margin-top:20px;">
            الإجمالي: ${total} DI
        </h3>
    `;
}

// تحديث العدد (صح 100%)
function updateCount(){

    let old = document.querySelector(".cart-count");
    if(old) old.remove();

    let count = Object.values(cart).reduce((sum, item) => sum + item.qty, 0);

    if(count > 0){
        let span = document.createElement("span");
        span.className = "cart-count";
        span.innerText = count;
        cartBtn.appendChild(span);
    }
}

// حفظ
function saveCart(){
    localStorage.setItem("cart", JSON.stringify(cart));
}

function showToast(message = "تمت إضافة الكتاب إلى السلة ✓"){

    toast.innerText = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2000);
}
})
