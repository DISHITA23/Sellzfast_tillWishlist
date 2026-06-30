const params = new URLSearchParams(window.location.search);

const productId = params.get("id");
console.log("Product ID:", productId);

loadProduct();

async function loadProduct() {

    const response =
    await fetch("api/getProduct.php?id=" + productId);

    const product =
    await response.json();

    console.log("Product:", product);

    document.getElementById("title").value =
    product.title;

    document.getElementById("category").value =
    product.category;

    document.getElementById("subcategory").value =
    product.subcategory;

    document.getElementById("description").value =
    product.description;

    document.getElementById("location").value =
    product.location;

    document.getElementById("phoneNumber").value =
    product.phone;

    if(product.selling_type=="fixed"){

        document.querySelector(
            "input[value='fixed']"
        ).checked=true;

        document.getElementById("price").value=
        product.price;

    }

}

const saveBtn =
document.getElementById("publishBtn");

saveBtn.addEventListener("click", updateProduct);

async function updateProduct(){

    const data = {

    id: productId,

    title: document.getElementById("title").value,

    category: document.getElementById("category").value,

    subcategory: document.getElementById("subcategory").value,

    condition: document.getElementById("condition").value,

    description: document.getElementById("description").value,

    sellingType: document.querySelector(
        "input[name='sellingType']:checked"
    ).value,

    price: document.getElementById("price").value,

    location: document.getElementById("location").value,

    phone: document.getElementById("phoneNumber").value

};

    const response=
    await fetch(

        "api/updateProduct.php",

        {

            method:"POST",

            headers:{

                "Content-Type":"application/json"

            },

            body:JSON.stringify(data)

        }

    );

    const result=
    await response.json();

    if(result.status=="success"){

        alert("Product Updated Successfully!");

        window.location="my_listings.html";

    }

    else{

        alert("Unable to update product.");

    }

}