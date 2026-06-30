<?php

include "config.php";

if (!isset($_SESSION["user_id"])) {

    echo json_encode([
        "status"=>"login_required"
    ]);

    exit();

}

$data = json_decode(file_get_contents("php://input"), true);

$user_id = $_SESSION["user_id"];
$product_id = $data["product_id"];

$sql = "DELETE FROM wishlist
        WHERE user_id=? AND product_id=?";

$stmt = $conn->prepare($sql);

$stmt->bind_param("ii", $user_id, $product_id);

$stmt->execute();

echo json_encode([
    "status"=>"success"
]);

?>