<?php
session_start();
include "db.php";

$total_users = $conn->query("SELECT COUNT(*) as total FROM users")->fetch_assoc()['total'];
$total_predictions = $conn->query("SELECT COUNT(*) as total FROM predictions")->fetch_assoc()['total'];
?>
$conn = new mysqli("localhost", "root", "", "kidney_system");

if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>