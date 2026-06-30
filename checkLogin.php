<?php

include "config.php";

header("Content-Type: application/json");

if(isset($_SESSION["user_id"])){

echo json_encode([
    "loggedIn"=>true,
    "first_name"=>$_SESSION["first_name"],
    "email"=>$_SESSION["email"]
]);
}
else{

echo json_encode([

"loggedIn"=>false

]);

}

?>