<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET');
header('Access-Control-Allow-Headers: Content-Type');

require_once 'config.php';

// Check if request method is GET
if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    echo json_encode([
        'success' => false,
        'error' => 'Only GET requests are allowed'
    ]);
    exit;
}

// Get database connection
$conn = getDBConnection();

// Get limit from query parameter (default: 10)
$limit = isset($_GET['limit']) ? intval($_GET['limit']) : 10;
$limit = min(max($limit, 1), 100); // Limit between 1 and 100

// Prepare SQL statement to get recent games
$sql = "SELECT id, result, played_at FROM game_results ORDER BY played_at DESC LIMIT ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $limit);

// Execute the statement
if ($stmt->execute()) {
    $result = $stmt->get_result();
    $games = [];
    
    while ($row = $result->fetch_assoc()) {
        $games[] = $row;
    }
    
    echo json_encode([
        'success' => true,
        'games' => $games,
        'count' => count($games)
    ]);
} else {
    echo json_encode([
        'success' => false,
        'error' => 'Failed to retrieve game history: ' . $stmt->error
    ]);
}

// Close connections
$stmt->close();
$conn->close();
?>
