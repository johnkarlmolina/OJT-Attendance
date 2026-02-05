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

// Get database connection
$conn = getDBConnection();

// Check if user exists
$stmt = $conn->prepare("SELECT id, username, password, full_name, role FROM login WHERE username = ?");
$stmt->bind_param("s", $username);
$stmt->execute();
$result = $stmt->get_result();

if ($result->num_rows === 0) {
    echo json_encode(['success' => false, 'message' => 'Invalid username or password']);
    exit;
}

$user = $result->fetch_assoc();

// Verify password (direct comparison since passwords are stored as plain text)
if ($password === $user['password']) {
    // Login successful
    unset($user['password']); // Remove password from response
    unset($user['created_at']); // Remove created_at from response
    unset($user['updated_at']); // Remove updated_at from response
    
    echo json_encode([
        'success' => true,
        'message' => 'Login successful',
        'user' => $user
    ]);
} else {
    echo json_encode(['success' => false, 'message' => 'Invalid username or password']);
}

$stmt->close();
$conn->close();
?>
