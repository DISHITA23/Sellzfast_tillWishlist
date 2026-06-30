const container =
document.getElementById("myProducts");

async function loadMyProducts() {

    const response =
    await fetch("api/getMyProducts.php");

    const products =
    await response.json();

    container.innerHTML = "";

    if(products.length===0){

        container.innerHTML=
        "<h2>No products uploaded yet.</h2>";

        return;

    }

    products.forEach(product=>{

        let images=
        JSON.parse(product.images);

        let image=
        images.length
        ? "uploads/"+images[0]
        : "https://via.placeholder.com/250";

        container.innerHTML+=`

        <div class="my-product-card">

            <img src="${image}">

            <div class="my-product-info">

                <h2>${product.title}</h2>

                <p>

                    ₹${product.price}

                </p>

                <p>

                    ${product.category}

                </p>

                <p>

                    📍 ${product.location}

                </p>

                <div class="listing-buttons">

                    <button class="view-btn">

                        👁 View

                    </button>

                    <button
                        class="edit-btn"
                        onclick="window.location='edit_listing.html?id=${product.id}'">

                        ✏ Edit

                    </button>

                    <button
                        class="delete-btn"
                        onclick="deleteProduct(${product.id})">

                        🗑 Delete

                    </button>

                </div>

            </div>

        </div>

        `;

    });

}

loadMyProducts();

async function deleteProduct(id){

    const confirmDelete = confirm(
        "Are you sure you want to delete this listing?"
    );

    if(!confirmDelete){
        return;
    }

    const response = await fetch(
        "api/deleteProduct.php?id=" + id
    );

    const result = await response.json();

    if(result.status === "success"){

        alert("Product deleted successfully!");

        location.reload();

    }
    else{

        alert("Unable to delete product.");

    }

}