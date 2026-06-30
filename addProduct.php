<?php

session_start();

require_once("config.php");
if(!isset($_SESSION['user_id'])){
    
    echo json_encode([
        "status"=>"error",
        "message"=>"Login required"
    ]);
    
    exit();
}

$user_id = $_SESSION['user_id'];

$title = $_POST['title'];
$category = $_POST['category'];
$subcategory = $_POST['subcategory'];
$condition = $_POST['condition'];
$description = $_POST['description'];
$selling_type = $_POST['sellingType'];
$price = $_POST['price'] ?? null;
$starting_bid = $_POST['startingBid'] ?? null;
$reserve_price = $_POST['reservePrice'] ?? null;
$location = $_POST['location'];
$phone = $_POST['phoneNumber'];

$imageNames = [];

if(isset($_FILES['images'])){

    foreach($_FILES['images']['tmp_name'] as $key=>$tmp){

        $fileName =
        time()."_".
        basename(
        $_FILES['images']['name'][$key]
        );

        move_uploaded_file(
            $tmp,
            "../uploads/".$fileName
        );

        $imageNames[] = $fileName;
    }
}

$images =
json_encode($imageNames);

$sql =
"INSERT INTO products(

user_id,
title,
category,
subcategory,
product_condition,
description,
selling_type,
price,
starting_bid,
reserve_price,
location,
phone,
images

)

VALUES(

?,?,?,?,?,?,?,?,?,?,?,?,?

)";

$stmt =
$conn->prepare($sql);

$stmt->bind_param(

"issssssdddsss",

$user_id,
$title,
$category,
$subcategory,
$condition,
$description,
$selling_type,
$price,
$starting_bid,
$reserve_price,
$location,
$phone,
$images

);

$stmt->execute();

echo json_encode([
"status"=>"success",
"message"=>"Product published successfully"
]);

?>