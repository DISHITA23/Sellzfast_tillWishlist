<?php

include "config.php";

header("Content-Type: application/json");

$data=json_decode(file_get_contents("php://input"),true);

$email=$data["email"];
$password=$data["password"];

$stmt=$conn->prepare("SELECT * FROM users WHERE email=?");
$stmt->bind_param("s",$email);
$stmt->execute();

$result=$stmt->get_result();

if($result->num_rows==0){

echo json_encode([

"status"=>"error",

"message"=>"Invalid Email"

]);

exit();

}

$user=$result->fetch_assoc();

if(password_verify($password,$user["password"])){

$_SESSION["user_id"]=$user["id"];

$_SESSION["first_name"]=$user["first_name"];
$_SESSION["email"] = $user["email"];

echo json_encode([
    "status"=>"success",
    "first_name"=>$user["first_name"],
    "email"=>$user["email"]
]);

}

else{

echo json_encode([

"status"=>"error",

"message"=>"Incorrect Password"

]);

}

?>