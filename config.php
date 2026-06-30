<?php

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}
$host="localhost";
$user="root";
$password="";
$database="sellzfast";

$conn=new mysqli(
$host,
$user,
$password,
$database
);

if($conn->connect_error){

die("Connection Failed");

}

?>