<?php
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

require_once 'db.php';

if (!isset($_FILES['photo']) || !isset($_POST['user_id'])) {
    echo json_encode(['success' => false, 'message' => 'Missing photo or user_id']);
    exit;
}

$user_id = intval($_POST['user_id']);
$file = $_FILES['photo'];

// Validate file
$allowed_types = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif'];
$max_size = 5 * 1024 * 1024; // 5MB

if (!in_array($file['type'], $allowed_types)) {
    echo json_encode(['success' => false, 'message' => 'Invalid file type. Only JPG, PNG, GIF allowed']);
    exit;
}

if ($file['size'] > $max_size) {
    echo json_encode(['success' => false, 'message' => 'File too large. Max 5MB']);
    exit;
}

// Create uploads directory if not exists
$upload_dir = '../uploads/profile_photos/';
if (!file_exists($upload_dir)) {
    mkdir($upload_dir, 0777, true);
}

// Generate unique filename
$extension = pathinfo($file['name'], PATHINFO_EXTENSION);
$filename = 'user_' . $user_id . '_' . time() . '.' . $extension;
$filepath = $upload_dir . $filename;

// Move uploaded file
if (move_uploaded_file($file['tmp_name'], $filepath)) {
    // Save to database
    $photo_url = 'uploads/profile_photos/' . $filename;
    
    try {
        // Check if profile exists
        $stmt = $conn->prepare("SELECT id FROM user_profiles WHERE user_id = ?");
        $stmt->bind_param("i", $user_id);
        $stmt->execute();
        $result = $stmt->get_result();
        
        if ($result->num_rows > 0) {
            // Update existing profile
            $stmt = $conn->prepare("UPDATE user_profiles SET photo_url = ? WHERE user_id = ?");
            $stmt->bind_param("si", $photo_url, $user_id);
        } else {
            // Insert new profile
            $stmt = $conn->prepare("INSERT INTO user_profiles (user_id, photo_url) VALUES (?, ?)");
            $stmt->bind_param("is", $user_id, $photo_url);
        }
        
        if ($stmt->execute()) {
            echo json_encode(['success' => true, 'photo_url' => 'http://localhost/' . $photo_url]);
        } else {
            echo json_encode(['success' => false, 'message' => 'Failed to save photo URL']);
        }
        
        $stmt->close();
    } catch (Exception $e) {
        echo json_encode(['success' => false, 'message' => 'Error: ' . $e->getMessage()]);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Failed to upload file']);
}

$conn->close();
?>
