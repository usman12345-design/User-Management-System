<?php 
include  "config.php";
$json_data=file_get_contents("php://input");
$data=json_decode($json_data,true);
$id=$data['id'];
$name=$data['name'];
$email=$data['email'];
$sql ="UPDATE  register SET name='{$name}', email='{$email}' WHERE id='{$id}';" or die ("issue in sql command");
    if(mysqli_query($conn,$sql)){
        echo json_encode(true);
        
    }else{
        echo json_encode(false); ;
    }
mysqli_close($conn);
?>