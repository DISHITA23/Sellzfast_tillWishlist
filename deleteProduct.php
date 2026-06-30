<?php

include "config.php";

if(!isset($_GET["id"])){

    echo json_encode([
        "status"=>"error"
    ]);

    exit();

}

$id = $_GET["id"];

/* Get image names */

$sql = "SELECT images FROM products WHERE id=?";

$stmt = $conn->prepare($sql);

$stmt->bind_param("i",$id);

$stmt->execute();

$result = $stmt->get_result();

$product = $result->fetch_assoc();

/* Delete uploaded images */

if($product){

    $images = json_decode($product["images"], true);

    if(is_array($images)){

        foreach($images as $image){

            $path = "../uploads/".$image;

            if(file_exists($path)){

                unlink($path);

            }

        }

    }

}

/* Delete product */

$sql = "DELETE FROM products WHERE id=?";

$stmt = $conn->prepare($sql);

$stmt->bind_param("i",$id);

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

?>