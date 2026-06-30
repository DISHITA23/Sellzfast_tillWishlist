const wishlistGrid =
document.getElementById("wishlistGrid");

async function loadWishlistProducts(){

    const response =
    await fetch("api/getWishlistProducts.php");

    const products =
    await response.json();

    wishlistGrid.innerHTML="";

    if(products.length===0){

        wishlistGrid.innerHTML=`
            <h2>Your wishlist is empty ❤️</h2>
        `;

        return;

    }

    products.forEach(product=>{

        const images =
        JSON.parse(product.images);

        const image =
        images.length
        ? "uploads/"+images[0]
        : "https://via.placeholder.com/300";

        const card =
        document.createElement("div");

        card.className="product-card";

        card.innerHTML=`

            <img src="${image}">

            <h3>${product.title}</h3>

            <p>₹${Number(product.price).toLocaleString("en-IN")}</p>

            <button
            onclick="removeWishlist(${product.id})">

            Remove ❤️

            </button>

        `;

        wishlistGrid.appendChild(card);

    });

}

loadWishlistProducts();

async function removeWishlist(productId){

    await fetch("api/removeWishlist.php",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify({
            product_id:productId
        })

    });

    loadWishlistProducts();

}