<?php

include "config.php";

header("Content-Type: application/json");

$data=json_decode(file_get_contents("php://input"),true);

$firstName=trim($data["first_name"]);
$lastName=trim($data["last_name"]);
$email=trim($data["email"]);
$password=trim($data["password"]);

if(
empty($firstName) ||
empty($lastName) ||
empty($email) ||
empty($password)
){

echo json_encode([
"status"=>"error",
"message"=>"Please fill all fields"
]);

exit();

}

$check=$conn->prepare("SELECT id FROM users WHERE email=?");
$check->bind_param("s",$email);
$check->execute();
$result=$check->get_result();

if($result->num_rows>0){

echo json_encode([
"status"=>"error",
"message"=>"Email already exists"
]);

exit();

}

$hashedPassword=password_hash($password,PASSWORD_DEFAULT);

$stmt=$conn->prepare("INSERT INTO users(first_name,last_name,email,password) VALUES(?,?,?,?)");

$stmt->bind_param(

"ssss",

$firstName,

$lastName,

$email,

$hashedPassword

);

if($stmt->execute()){

echo json_encode([

"status"=>"success",

"message"=>"Registration Successful"

]);

}

else{

echo json_encode([

"status"=>"error",

"message"=>"Registration Failed"

]);

}

?>