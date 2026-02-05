<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

// Handle preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

// Database configuration
$servername = "localhost";
$username = "root";
$password = "";
$database = "attendance";

// Create connection function
function getDBConnection() {
    global $servername, $username, $password, $database;
    
    $conn = mysqli_connect($servername, $username, $password, $database);
    
    if (!$conn) {
        die(json_encode(['success' => false, 'message' => 'Database connection failed: ' . mysqli_connect_error()]));
    }
    
    return $conn;
}
?>
