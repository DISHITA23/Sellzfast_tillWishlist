// 1️⃣ Image Preview

/* ==========================================================
                    SELL PAGE
========================================================== */

const imageInput =
document.getElementById("productImages");

const imagePreview =
document.getElementById("imagePreview");

if (imageInput) {

    imageInput.addEventListener("change", function () {

        const files = this.files;

        if (files.length > 5) {

            alert("You can upload a maximum of 5 images.");

            this.value = "";

            imagePreview.innerHTML = "";

            return;
        }

        imagePreview.innerHTML = "";

        for (let i = 0; i < files.length; i++) {

            const reader = new FileReader();

            reader.onload = function (e) {

                const img =
                    document.createElement("img");

                img.src = e.target.result;

                img.style.width = "120px";
                img.style.height = "120px";
                img.style.objectFit = "cover";
                img.style.borderRadius = "10px";
                img.style.margin = "5px";

                imagePreview.appendChild(img);

            };

            reader.readAsDataURL(files[i]);

        }

    });

}
// 2️⃣ Fixed Price / Auction Toggle

const sellingTypes =
document.querySelectorAll('input[name="sellingType"]');

const fixedPriceBox =
document.getElementById("fixedPriceBox");

const auctionBox =
document.getElementById("auctionBox");

if(sellingTypes.length){

sellingTypes.forEach(radio=>{

radio.addEventListener("change",()=>{

if(radio.value==="fixed"){

fixedPriceBox.style.display="block";

auctionBox.style.display="none";

}else{

fixedPriceBox.style.display="none";

auctionBox.style.display="block";

}

});

});

}

// 3️⃣ Auto-fill Location

const sellLocation =
document.getElementById("location");

if(sellLocation){

if(navigator.geolocation){

navigator.geolocation.getCurrentPosition(async(position)=>{

const lat=position.coords.latitude;

const lon=position.coords.longitude;

try{

const response=await fetch(
`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`
);

const data=await response.json();

sellLocation.value=

`${data.address.city ||
data.address.town ||
data.address.village},
${data.address.state}`;

}catch(e){

console.log(e);

}

});

}

}

// 4️⃣ Basic Validation

const sellForm = document.getElementById("sellForm");

if (sellForm) {

    sellForm.addEventListener("submit", async function (e) {

        e.preventDefault();

        const formData = new FormData(this);

        const response = await fetch("api/addProduct.php", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        alert(data.message);

        if (data.status === "success") {

            window.location.href = "index.html";

        }

    });

}

// publish button js

const publishBtn =
document.getElementById("publishBtn");

if(publishBtn){

publishBtn.addEventListener(
"click",
async ()=>{

const formData =
new FormData();

formData.append(
"title",
document.getElementById("title").value
);

formData.append(
"category",
document.getElementById("category").value
);

formData.append(
"subcategory",
document.getElementById("subcategory").value
);

formData.append(
"condition",
document.getElementById("condition").value
);

formData.append(
"description",
document.getElementById("description").value
);

formData.append(
"sellingType",
document.querySelector(
'input[name="sellingType"]:checked'
).value
);

formData.append(
"price",
document.getElementById("price").value
);

formData.append(
"startingBid",
document.getElementById("startingBid").value
);

formData.append(
"reservePrice",
document.getElementById("reservePrice").value
);

formData.append(
"location",
document.getElementById("location").value
);

formData.append(
"phoneNumber",
document.getElementById("phoneNumber").value
);

const files =
document.getElementById(
"productImages"
).files;

for(let i=0;i<files.length;i++){

formData.append(
"images[]",
files[i]
);

}

const response =
await fetch(
"api/addProduct.php",
{
method:"POST",
body:formData
}
);

const data =
await response.json();

alert(data.message);

if(data.status==="success"){

window.location.href=
"index.html";

}

});
}