<?php

include "config.php";

if(!isset($_SESSION["user_id"])){

    echo json_encode([]);

    exit();

}

$user_id = $_SESSION["user_id"];

$sql = "SELECT p.*

FROM wishlist w

JOIN products p

ON w.product_id = p.id

WHERE w.user_id=?";

$stmt = $conn->prepare($sql);

$stmt->bind_param("i",$user_id);

$stmt->execute();

$result = $stmt->get_result();

$products = [];

while($row = $result->fetch_assoc()){

    $products[] = $row;

}

echo json_encode($products);

?>