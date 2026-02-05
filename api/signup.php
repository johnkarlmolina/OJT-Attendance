<?php
require_once 'config.php';

// Get POST data
$data = json_decode(file_get_contents('php://input'), true);

if (!isset($data['username']) || !isset($data['password'])) {
    echo json_encode(['success' => false, 'message' => 'Username and password are required']);
    exit;
}

$username = $data['username'];
$password = $data['password'];
$full_name = isset($data['full_name']) ? $data['full_name'] : 'User';
$role = 'employee'; // Default role

// Get database connection
$conn = getDBConnection();

// Check if username already exists
$stmt = $conn->prepare("SELECT id FROM login WHERE username = ?");
$stmt->bind_param("s", $username);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows > 0) {
    echo json_encode(['success' => false, 'message' => 'Username already exists']);
    exit;
}

// Insert new user
$stmt = $conn->prepare("INSERT INTO login (username, password, full_name, role, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)");
$created_at = time();
$updated_at = time();
$stmt->bind_param("ssssii", $username, $password, $full_name, $role, $created_at, $updated_at);

if ($stmt->execute()) {
    echo json_encode([
        'success' => true,
        'message' => 'Account created successfully'
    ]);
} else {
    echo json_encode([
        'success' => false,
        'message' => 'Failed to create account: ' . $conn->error
    ]);
}

$stmt->close();
$conn->close();
?>
