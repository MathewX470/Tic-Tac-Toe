<?php
// Database configuration
define('DB_HOST', 'localhost');
define('DB_USER', 'tictactoe_user');
define('DB_PASS', 'Root@1234');
define('DB_NAME', 'tictactoe_db');

// Create connection
function getDBConnection() {
    $conn = new mysqli(DB_HOST, DB_USER, DB_PASS, DB_NAME);
    
    if ($conn->connect_error) {
        die(json_encode([
            'success' => false,
            'error' => 'Database connection failed: ' . $conn->connect_error
        ]));
    }
    
    return $conn;
}
?>
