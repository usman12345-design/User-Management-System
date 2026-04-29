<?php 
include "config.php";

$json_data = file_get_contents("php://input");
$data = json_decode($json_data, true);
$name = $data['name'] ?? "";

if (!empty($name)) {
    // Corrected: Removed "or die" from the string assignment
    $sql = "SELECT * FROM register WHERE name = '{$name}'";
} else {
    $sql = "SELECT * FROM register";
}

$result = mysqli_query($conn, $sql) or die("Query Failed: " . mysqli_error($conn));

if (mysqli_num_rows($result) > 0) {
    $output = mysqli_fetch_all($result, MYSQLI_ASSOC);
    echo json_encode($output);
} else {
    // Fix: Added quotes around "error"
    echo json_encode("error"); 
}
mysqli_close($conn);
?>
