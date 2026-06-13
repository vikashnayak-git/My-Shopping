<?php

$conn = mysqli_connect("localhost","root","");

$data = json_decode(file_get_contents("php://input"), true);


if (!$conn) {
        die("Connection Failed: " . mysqli_connect_error());
}
echo "Success connecting to DB";
    
$product = $data['productName'];
$quantity = $data['quantity'];
$price = $data['price'];

$sql = "INSERT INTO myshop(product_name, quantity, price)
        VALUES('$product','$quantity','$price')";

mysqli_query($conn,$sql);
if($conn->query($sql)==true){
    echo "<br>";
    echo "Data Successfully Insert in DB";
}        
else{
    echo "<br>";
    echo "ERROR: $sql <br> $conn->error";
} 

$conn->close();

?>