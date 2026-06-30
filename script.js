const moonSVG = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 26 26" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-moon"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454l0 .008" /></svg>`;
const sunSVG = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler icons-tabler-outline icon-tabler-sun"><path stroke="none" d="M0 0h24v24H0z" fill="none" /><path d="M8 12a4 4 0 1 0 8 0a4 4 0 1 0 -8 0" /><path d="M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7" /></svg>`;
let wishlist = [];

/* LOAD SAVED THEME */

const toggleBtn = document.getElementById("theme-toggle");

if (toggleBtn) {

    let currentTheme =
        localStorage.getItem("theme");

    if (currentTheme === "dark") {

        document.documentElement
            .setAttribute("data-theme", "dark");

        toggleBtn.innerHTML = sunSVG;

    } else {

        toggleBtn.innerHTML = moonSVG;

    }

    toggleBtn.addEventListener("click", () => {

        let theme =
            document.documentElement
                .getAttribute("data-theme");

        if (theme === "dark") {

            document.documentElement
                .removeAttribute("data-theme");

            localStorage.setItem("theme", "light");

            toggleBtn.innerHTML = moonSVG;

        } else {

            document.documentElement
                .setAttribute("data-theme", "dark");

            localStorage.setItem("theme", "dark");

            toggleBtn.innerHTML = sunSVG;

        }

    });

}

//-----------------LANGUAGE ------------------//

const langItems = document.querySelectorAll(".lang-dropdown p");
const currentLang = document.getElementById("current-lang");

if (currentLang) {

    let savedLang =
        localStorage.getItem("language") || "EN";

    currentLang.textContent = savedLang;

    langItems.forEach(item => {

        item.addEventListener("click", () => {

            let lang =
                item.getAttribute("data-lang");

            localStorage.setItem("language", lang);

            currentLang.textContent = lang;

        });

    });

}

/* ================= SUB NAVBAR FILTER ================= */

const subNavItems = document.querySelectorAll(".center-menu span");
subNavItems.forEach(item => {
    item.addEventListener("click", (e) => {
        e.preventDefault();

        /* REMOVE ACTIVE */
        subNavItems.forEach(nav =>
            nav.classList.remove("active-subnav")
        );

        /* ADD ACTIVE */
        item.classList.add("active-subnav");

        /* GET CATEGORY */
        const category = item.dataset.category;

        /* SHOW ALL */
        if (category === "all") {
            loadProducts(0);
            attachProductEvents();
            attachPopupEvents();
            return;
        }

        /* CLEAR GRID */
        productGrid.innerHTML = "";
        let allProducts = [];
        products.forEach(page => {
            allProducts = [
                ...allProducts,
                ...page
            ];
        });

        /* FILTER */

        const filteredProducts =
            allProducts.filter(product =>
                product.category === category
            );

        filteredProducts.forEach(product => {
            const card = document.createElement("div");
            card.className = `product-card ${product.type}`;
            card.innerHTML = `
                <img src="${product.image}">
                <h4>${product.name}</h4>
                <p>${product.price}</p>
            `;
            productGrid.appendChild(card);
        });
        attachProductEvents();
        attachPopupEvents();
    });
});

//!-- ================= HERO ================= -->

document.addEventListener("DOMContentLoaded", () => {

    const slides = document.querySelector(".slides");
    const dots = document.querySelectorAll(".dot");
    const nextBtn = document.querySelector(".right");
    const prevBtn = document.querySelector(".left");

    if (!slides || dots.length === 0) return; // safety

    const totalSlides = dots.length;
    let index = 0;

    /* UPDATE */
    function updateCarousel() {
        slides.style.transform = `translateX(-${index * 100}%)`;

        dots.forEach(dot => dot.classList.remove("active"));
        dots[index].classList.add("active");
    }

    /* NEXT */
    function nextSlide() {
        index = (index + 1) % totalSlides;
        updateCarousel();
    }

    /* PREV */
    function prevSlide() {
        index = (index - 1 + totalSlides) % totalSlides;
        updateCarousel();
    }

    /* AUTO */
    let autoSlide = setInterval(nextSlide, 3000);

    function resetAuto() {
        clearInterval(autoSlide);
        autoSlide = setInterval(nextSlide, 3000);
    }

    /* ARROWS */
    if (nextBtn) {
        nextBtn.addEventListener("click", () => {
            nextSlide();
            resetAuto();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener("click", () => {
            prevSlide();
            resetAuto();
        });
    }

    /* DOTS */
    dots.forEach((dot, i) => {
        dot.addEventListener("click", () => {
            index = i;
            updateCarousel();
            resetAuto();
        });
    });
});

/* ================= PRODUCT CARD INTERACTION ================= */

const selectedProduct = document.getElementById("selected-product");
const selectedStatus = document.getElementById("selected-status");

function attachProductEvents() {
    const productCards = document.querySelectorAll(".product-card");
    if (
        productCards.length > 0 &&
        selectedProduct &&
        selectedStatus
    ) {
        productCards.forEach(card => {
            card.addEventListener("click", () => {
                /* REMOVE PREVIOUS ACTIVE */
                productCards.forEach(c =>
                    c.classList.remove("active-product")
                );
                /* ADD ACTIVE CARD */
                card.classList.add("active-product");
                /* PRODUCT NAME */
                const productName =
                    card.querySelector("h4").innerText;
                /* STATUS */
                let productStatus = "Buy Now";
                if (
                    card.classList.contains("bidding")
                ) {
                    productStatus = "Live Bidding";
                }
                /* UPDATE RIGHT PANEL */
                selectedProduct.innerText = productName;
                selectedStatus.innerText = productStatus;
                /* SMALL ANIMATION */
                selectedStatus.style.transform = "scale(1.1)";
                setTimeout(() => {
                    selectedStatus.style.transform = "scale(1)";
                }, 200);
            });
        });
    }
}


/* CATEGORY ACTIVE EFFECT */

const categories =
    document.querySelectorAll(".category-group li");
if (categories.length > 0) {
    categories.forEach(category => {
        category.addEventListener("click", () => {
            /* REMOVE OLD ACTIVE */
            categories.forEach(cat =>
                cat.classList.remove("active-category")
            );
            /* ADD NEW ACTIVE */
            category.classList.add("active-category");
        });
    });

}


/* ================= SUBCATEGORY FILTER ================= */

const categoryItems =
    document.querySelectorAll(
        ".category-group li"
    );
categoryItems.forEach(item => {
    item.addEventListener("click", () => {
        const category = item.dataset.category;
        productGrid.innerHTML = "";
        let allProducts = [];
        products.forEach(page => {
            allProducts = [
                ...allProducts,
                ...page
            ];
        });
        const filteredProducts =
            allProducts.filter(product =>
                product.category === category
            );
        if (filteredProducts.length === 0) {
            productGrid.innerHTML =
                `<h2>No products found</h2>`;
            return;
        }

        filteredProducts.forEach(product => {
            const card =
                document.createElement("div");
            card.className = `product-card ${product.type}`;
            card.innerHTML = `
                <img src="${product.image}">
                <h4>${product.name}</h4>
                <p>${product.price}</p>
            `;
            productGrid.appendChild(card);
        });
        attachProductEvents();
        attachPopupEvents();
    });
});


/* LIVE RANDOM BIDDING COUNT*/

const liveBox =
    document.querySelector(".live-box p");

if (liveBox) {
    liveBox.innerText = "Live Auctions Coming Soon";
}



/* AUTH MODAL */

document.addEventListener("DOMContentLoaded", () => {
    const loginModal = document.getElementById("login-modal");
    const signupModal = document.getElementById("signup-modal");
    const openLogin = document.getElementById("open-login");
    const openSignup = document.getElementById("open-signup");
    const openLoginBack = document.getElementById("open-login-back");
    const closeLogin = document.querySelector(".close-modal");
    const closeSignup = document.querySelector(".close-signup");


    // /* OPEN LOGIN */
    // openLogin.addEventListener("click", () => {
    //     loginModal.classList.add("active");
    // });


    /* OPEN SIGNUP */
    openSignup.addEventListener("click", () => {
        loginModal.classList.remove("active");
        signupModal.classList.add("active");
    });


    /* BACK TO LOGIN */
    openLoginBack.addEventListener("click", () => {
        signupModal.classList.remove("active");
        loginModal.classList.add("active");
    });


    // /* CLOSE LOGIN */
    // closeLogin.addEventListener("click", () => {
    //     loginModal.classList.remove("active");
    // });

    if (openLogin) {
        openLogin.addEventListener("click", () => {
            loginModal.classList.add("active");
        });
    }

    if (closeLogin) {
        closeLogin.addEventListener("click", () => {
            loginModal.classList.remove("active");
        });
    }


    /* CLOSE SIGNUP */
    closeSignup.addEventListener("click", () => {
        signupModal.classList.remove("active");
    });


    /* CLICK OUTSIDE */
    window.addEventListener("click", (e) => {
        if (e.target === loginModal) {
            loginModal.classList.remove("active");
        }
        if (e.target === signupModal) {
            signupModal.classList.remove("active");
        }
    });
});


/* ================= MOBILE MENU ================= */

const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
const mobileMenuWrapper = document.querySelector(".mobile-menu-wrapper");
if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", () => {
        mobileMenuWrapper.classList.toggle("active");
    });
}

/* ============== CHATBOT ============== */

const chatbotToggle = document.getElementById("chatbot-toggle");
const chatbotBox = document.getElementById("chatbot-box");
const closeChatbot = document.getElementById("close-chatbot");
const sendChat = document.getElementById("send-chat");
const chatbotInput = document.getElementById("chatbot-input");
const chatbotBody = document.getElementById("chatbot-body");
/* OPEN */

chatbotToggle.addEventListener("click", () => {
    chatbotBox.classList.toggle("active");
});

/* CLOSE */

closeChatbot.addEventListener("click", () => {
    chatbotBox.classList.remove("active");
});

/* SEND MESSAGE */

function sendMessage() {
    let message = chatbotInput.value.trim();
    if (message === "") return;

    /* USER MESSAGE */

    const userDiv = document.createElement("div");
    userDiv.className = "user-message";
    userDiv.textContent = message;
    chatbotBody.appendChild(userDiv);

    /* BOT REPLY */

    setTimeout(() => {
        const botDiv = document.createElement("div");
        botDiv.className = "bot-message";
        botDiv.textContent = "🤖 SellzFast AI received: " + message;
        chatbotBody.appendChild(botDiv);
        chatbotBody.scrollTop = chatbotBody.scrollHeight;
    }, 600);
    chatbotInput.value = "";
    chatbotBody.scrollTop = chatbotBody.scrollHeight;
}

sendChat.addEventListener("click", sendMessage);

chatbotInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        sendMessage();
    }
});

/* ================= MOBILE DROPDOWN ACTIONS ================= */

const mobileSell = document.getElementById("mobile-sell");
const mobileLanguage = document.getElementById("mobile-language");
const mobileWishlist = document.getElementById("mobile-wishlist");
const mobileBidding = document.getElementById("mobile-bidding");
const mobileCart = document.getElementById("mobile-cart");

/* SELL */

if (mobileSell) {
    mobileSell.addEventListener("click", async () => {

    const response = await fetch("api/checkLogin.php");
    const data = await response.json();

    if(data.loggedIn){

        window.location.href = "sell_page.html";

    }else{

        localStorage.setItem(
            "redirectAfterLogin",
            "sell_page.html"
        );

        document
            .getElementById("login-modal")
            .classList.add("active");

    }

});
}

/* LANGUAGE */

if (mobileLanguage) {
    mobileLanguage.addEventListener("click", () => {
        const languageBox =
            document.querySelector(".lang-dropdown");
        languageBox.style.display =
            languageBox.style.display === "block"
                ? "none"
                : "block";
    });

}


/* WISHLIST */

if (mobileWishlist) {
    mobileWishlist.addEventListener("click", () => {
        alert("❤️ Wishlist opened");
    });
}

/* LIVE BIDDING */

if (mobileBidding) {
    mobileBidding.addEventListener("click", () => {
        alert("🔥 Live bidding section");
    });
}

/* CART */

if (mobileCart) {
    mobileCart.addEventListener("click", () => {
        alert("🛒 Cart opened");
    });
}


/* ================= PRODUCTS ================= */

let products = [];

async function fetchProducts() {

    try {

        const response =
            await fetch("api/getProducts.php");

        products =
            await response.json();
        
        await loadWishlist();

        loadProducts();

    }

    catch(err){

        console.log(err);

    }

}

fetchProducts();


/* GRID */
const productGrid = document.querySelector(".product-grid");

/* LOAD PRODUCTS */
function loadProducts() {

    productGrid.innerHTML = "";

    products.forEach(product => {

        let images =
            JSON.parse(product.images);

        let image =
            images.length > 0
            ? "uploads/" + images[0]
            : "https://via.placeholder.com/300";

        const card =
            document.createElement("div");

        card.className =
            "product-card";

        card.dataset.id =
            product.id;

        const heart = wishlist.includes(Number(product.id))
            ? "❤️"
            : "🤍";

        card.innerHTML = `

<div
class="wishlist-icon"
data-id="${product.id}">
${heart}
</div>

<div class="product-image">

<img src="${image}">

</div>

<div class="product-info">

<h3>${product.title}</h3>

<p class="product-condition">

⭐ ${product.product_condition}

</p>

<p class="product-location">

📍 ${product.location}

</p>

<h2>

₹${Number(product.price).toLocaleString("en-IN")}

</h2>

<button class="view-btn">

View Details →

</button>

</div>

`;

        productGrid.appendChild(card);

    });

    attachProductEvents();
    attachPopupEvents();
    attachWishlistEvents();
}



/* ================= PAGINATION ================= */


/* ================= PRODUCT POPUP ================= */
const productModal = document.getElementById("product-modal");
const popupImage = document.getElementById("popup-image");
const popupTitle = document.getElementById("popup-title");
const popupPrice = document.getElementById("popup-price");
const popupDescription = document.getElementById("popup-description");
const closeProductModal =
    document.querySelector(
        ".close-product-modal"
    );


function attachPopupEvents() {

    const productCards =
        document.querySelectorAll(".product-card");

    productCards.forEach(card => {

        card.addEventListener("click", () => {

            const productId =
                card.dataset.id;

            const product =
                products.find(
                    p => p.id == productId
                );

            if(!product) return;

            const images =
                JSON.parse(product.images);

            popupImage.src =
                images.length
                ? "uploads/" + images[0]
                : "";

            popupTitle.innerText =
                product.title;

            popupPrice.innerText =
                "₹" + product.price;

            popupDescription.innerText =
                product.description;

            popupExtraDetails.innerHTML = `

<p>
<b>Category:</b>
${product.category}
</p>

<p>
<b>Subcategory:</b>
${product.subcategory}
</p>

<p>
<b>Condition:</b>
${product.product_condition}
</p>

<p>
<b>Location:</b>
${product.location}
</p>

`;

            productModal.classList.add(
                "active"
            );

        });

    });

}


/* CLOSE */
closeProductModal.addEventListener("click", () => {
    productModal.classList.remove("active");

});

//-------------------------------------------------------------------------------------------

/* LOCATION */

const locationElement =
    document.getElementById("user-location");

if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
        async (position) => {

            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            try {
                const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`);
                const data = await response.json();

                const city =
                    data.address.city ||
                    data.address.town ||
                    data.address.village;

                const pincode = data.address.postcode;

                locationElement.innerText =
                    `${city} ${pincode}`;
            }

            catch (err) {
                locationElement.innerText =
                    "Location unavailable";
            }
        },

        () => {
            locationElement.innerText =
                "Permission denied";
        }
    );
}

else {
    locationElement.innerText =
        "Geolocation not supported";
}


// Register User

const signupBtn =
document.getElementById("signup-submit");

if(signupBtn){

signupBtn.addEventListener("click",async()=>{

const first_name=
document.getElementById("signup-first-name").value.trim();

const last_name=
document.getElementById("signup-last-name").value.trim();

const email=
document.getElementById("signup-email").value.trim();

const password=
document.getElementById("signup-password").value.trim();

const response=await fetch("api/register.php",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

first_name,

last_name,

email,

password

})

});

const data=await response.json();

alert(data.message);

if(data.status==="success"){

document
.getElementById("signup-modal")
.classList.remove("active");

document
.getElementById("login-modal")
.classList.add("active");

}

});

}

// Login User

const loginSubmitBtn = document.getElementById("login-submit");

if(loginSubmitBtn){

loginSubmitBtn.addEventListener("click",async()=>{

const email=document.getElementById("login-email").value.trim();

const password=document.getElementById("login-password").value.trim();

const response=await fetch("api/login.php",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({
email,
password
})

});

const data=await response.json();

if(data.status==="success"){

    showLoggedInUser(data.first_name,data.email);

    document
        .getElementById("login-modal")
        .classList.remove("active");

    const redirect =
        localStorage.getItem("redirectAfterLogin");

    if(redirect){

        localStorage.removeItem("redirectAfterLogin");

        window.location.href = redirect;

    }

}else{

alert(data.message);

}

});

}

// Check Login

async function checkLogin(){

try{

const response=await fetch("api/checkLogin.php");

const data=await response.json();

if(data.loggedIn){

showLoggedInUser(data.first_name, data.email);
}

}catch(err){

console.log(err);

}

}

document.addEventListener("DOMContentLoaded",checkLogin);

// Welcome User

function showLoggedInUser(name, email = "") {

    const authArea = document.getElementById("auth-area");

    authArea.innerHTML = `

    <div class="user-menu">

        <button id="userMenuBtn" class="user-btn">

            👤 ${name} ▼

        </button>

        <div id="userDropdown" class="user-dropdown">

            <div class="user-info">

                <h3>👋 Hello, ${name}!</h3>

                <p>${email}</p>

            </div>

            <hr>

            <a href="#" id="profileLink">
                👤 My Profile
            </a>

            <a href="my_listings.html">
                📦 My Listings
            </a>

            <a href="#" id="bidLink">
                💰 My Bids
            </a>

            <a href="#" id="wishlistLink">
                ❤️ Wishlist
            </a>

            <hr>

            <a href="#" id="logoutBtn">
                🚪 Logout
            </a>

        </div>

    </div>

    `;

    const userBtn = document.getElementById("userMenuBtn");
    const dropdown = document.getElementById("userDropdown");

    userBtn.addEventListener("click", function (e) {

        e.stopPropagation();

        dropdown.classList.toggle("show");

    });

    document.addEventListener("click", function () {

        dropdown.classList.remove("show");

    });

    dropdown.addEventListener("click", function (e) {

        e.stopPropagation();

    });

    document.getElementById("logoutBtn").addEventListener("click", async function (e) {

        e.preventDefault();

        await fetch("api/logout.php");

        location.reload();

    });

    document.getElementById("profileLink").addEventListener("click", function (e) {

        e.preventDefault();

        alert("👤 My Profile - Coming Soon");

    });


    document.getElementById("bidLink").addEventListener("click", function (e) {

        e.preventDefault();

        alert("💰 My Bids - Coming Soon");

    });

    document.getElementById("wishlistLink").addEventListener("click", function (e) {

        e.preventDefault();

        window.location.href = "my_wishlist.html";
    });

}
// Logout

async function logout(){

await fetch("api/logout.php");

location.reload();

}

// for Selling , first login 

const sellBtn = document.getElementById("sellBtn");

if (sellBtn) {

    sellBtn.addEventListener("click", async () => {

        const response = await fetch("api/checkLogin.php");
        const data = await response.json();

        if (data.loggedIn) {

            window.location.href = "sell_page.html";

        } else {

            // Remember where the user wanted to go
            localStorage.setItem("redirectAfterLogin", "sell_page.html");

            // Open login popup
            document.getElementById("login-modal").classList.add("active");

        }

    });

}

const popupExtraDetails =
document.getElementById(
    "popup-extra-details"
);


async function loadWishlist(){

    const response =
    await fetch("api/getWishlist.php");

    wishlist =
    await response.json();

}

function attachWishlistEvents(){

    document
    .querySelectorAll(".wishlist-icon")
    .forEach(icon=>{

        icon.addEventListener("click", async (e)=>{

            e.stopPropagation();

            const productId =
            icon.dataset.id;

            if(icon.innerHTML=="🤍"){

                const response =
                await fetch(
                    "api/addWishlist.php",
                    {
                        method:"POST",
                        headers:{
                            "Content-Type":"application/json"
                        },
                        body:JSON.stringify({
                            product_id:productId
                        })
                    }
                );

                const result =
                await response.json();

                if(result.status=="success"){

                    icon.innerHTML="❤️";

                }

                else if(result.status=="login_required"){

                    alert("Please login first.");

                }

            }

            else{

                const response =
                await fetch(
                    "api/removeWishlist.php",
                    {
                        method:"POST",
                        headers:{
                            "Content-Type":"application/json"
                        },
                        body:JSON.stringify({
                            product_id:productId
                        })
                    }
                );

                const result =
                await response.json();

                if(result.status=="success"){

                    icon.innerHTML="🤍";

                }

            }

        });

    });

}


