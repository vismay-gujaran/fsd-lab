<?php
$conn = mysqli_connect("localhost","root","","vmg");

if(!$conn){
    die("Connection Failed: " . mysqli_connect_error());
}
?>