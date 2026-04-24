<?php 
include  "config.php";
$name=$_POST['fname'];
$email=$_POST['email'];
$sql ="INSERT INTO register (name,email)VALUES ('{$name}','{$email}');" or die ("issue in sql command");
if($result=mysqli_query($conn,$sql)){
    echo "1";
}else{
    echo "0";
}
mysqli_close($conn);
?>