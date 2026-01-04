-- Tic Tac Toe Database Setup Script
-- This script creates the database, user, and table for the Tic Tac Toe game

-- Create database
CREATE DATABASE IF NOT EXISTS tictactoe_db;

-- Use the database
USE tictactoe_db;

-- Create the game_results table
CREATE TABLE IF NOT EXISTS game_results (
    id INT AUTO_INCREMENT PRIMARY KEY,
    result VARCHAR(50) NOT NULL,
    played_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_played_at (played_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Create user and grant privileges
-- Note: Replace 'your_password_here' with a strong password
CREATE USER IF NOT EXISTS 'tictactoe_user'@'localhost' IDENTIFIED BY 'your_password_here';
GRANT SELECT, INSERT ON tictactoe_db.* TO 'tictactoe_user'@'localhost';
FLUSH PRIVILEGES;

-- Display success message
SELECT 'Database setup completed successfully!' AS Status;

-- Show the created table structure
DESCRIBE game_results;
