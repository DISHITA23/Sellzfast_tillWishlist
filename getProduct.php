<?php

include "config.php";

if (!isset($_GET["id"])) {
    echo json_encode(["status" => "error", "message" => "Product ID missing"]);
    exit();
}

$id = $_GET["id"];

$sql = "SELECT * FROM products WHERE id = ?";

$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $id);
$stmt->execute();

$result = $stmt->get_result();

if ($result->num_rows == 0) {
    echo json_encode(["status" => "error", "message" => "Product not found"]);
    exit();
}

$product = $result->fetch_assoc();

echo json_encode($product);

?>
