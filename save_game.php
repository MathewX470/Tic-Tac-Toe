<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');
header('Access-Control-Allow-Headers: Content-Type');

require_once 'config.php';

// Check if request method is POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode([
        'success' => false,
        'error' => 'Only POST requests are allowed'
    ]);
    exit;
}

// Get the game result from POST data
$result = isset($_POST['result']) ? trim($_POST['result']) : '';

// Validate result
if (empty($result)) {
    echo json_encode([
        'success' => false,
        'error' => 'Game result is required'
    ]);
    exit;
}

// Validate result format
$validResults = ['Player X wins', 'Player O wins', 'Draw'];
if (!in_array($result, $validResults)) {
    echo json_encode([
        'success' => false,
        'error' => 'Invalid game result'
    ]);
    exit;
}

// Get database connection
$conn = getDBConnection();

// Prepare SQL statement
$stmt = $conn->prepare("INSERT INTO game_results (result, played_at) VALUES (?, NOW())");
$stmt->bind_param("s", $result);

// Execute the statement
if ($stmt->execute()) {
    echo json_encode([
        'success' => true,
        'message' => 'Game result saved successfully',
        'game_id' => $stmt->insert_id
    ]);
} else {
    echo json_encode([
        'success' => false,
        'error' => 'Failed to save game result: ' . $stmt->error
    ]);
}

// Close connections
$stmt->close();
$conn->close();
?>
