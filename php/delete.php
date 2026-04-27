<?php 
include  "config.php";
$id=$_POST['id'];
$sql ="DELETE FROM register WHERE id= '{$id}';" or die ("issue in sql command");
if($result=mysqli_query($conn,$sql)){
    echo "1";
}else{
    echo "0";
}
mysqli_close($conn);
?>