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
$db_servername = "localhost";
$db_username = "root";
$db_password = "";
$db_database = "attendance";

// Create connection function
function getDBConnection() {
    global $db_servername, $db_username, $db_password, $db_database;
    
    $conn = new mysqli($db_servername, $db_username, $db_password, $db_database);
    
    if ($conn->connect_error) {
        error_log("Connection failed: " . $conn->connect_error);
        die(json_encode(['success' => false, 'message' => 'Database connection failed: ' . $conn->connect_error]));
    }
    
    $conn->set_charset("utf8mb4");
    return $conn;
}
?>
