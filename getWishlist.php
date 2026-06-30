<?php

include "config.php";

if (!isset($_SESSION["user_id"])) {

    echo json_encode([]);

    exit();

}

$user_id = $_SESSION["user_id"];

$sql = "SELECT product_id
        FROM wishlist
        WHERE user_id=?";

$stmt = $conn->prepare($sql);

$stmt->bind_param("i", $user_id);

$stmt->execute();

$result = $stmt->get_result();

$wishlist = [];

while ($row = $result->fetch_assoc()) {

    $wishlist[] = $row["product_id"];

}

echo json_encode($wishlist);

?>