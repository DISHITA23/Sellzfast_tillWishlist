<?php

include "config.php";

$data = json_decode(file_get_contents("php://input"), true);

$id = $data["id"];

$title = $data["title"];
$category = $data["category"];
$subcategory = $data["subcategory"];
$condition = $data["condition"];
$description = $data["description"];
$sellingType = $data["sellingType"];
$price = $data["price"];
$location = $data["location"];
$phone = $data["phone"];


$sql = "UPDATE products SET

title=?,
category=?,
subcategory=?,
product_condition=?,
description=?,
selling_type=?,
price=?,
location=?,
phone=?

WHERE id=?";

$stmt = $conn->prepare($sql);

$stmt->bind_param(

"ssssssdssi",

$title,
$category,
$subcategory,
$condition,
$description,
$sellingType,
$price,
$location,
$phone,
$id

);

if($stmt->execute()){

    echo json_encode([

        "status"=>"success"

    ]);

}

else{

    echo json_encode([

        "status"=>"error"

    ]);

}