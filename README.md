# Tic Tac Toe - Full Stack Web Application

A complete full-stack Tic Tac Toe game deployed on AWS EC2 using the LAMP stack (Linux, Apache, MySQL, PHP). This project demonstrates frontend-backend communication, database integration, and cloud deployment.

## 📋 Table of Contents

- [Features](#features)
- [Technologies Used](#technologies-used)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Deployment Guide](#deployment-guide)
  - [Step 1: AWS EC2 Instance Setup](#step-1-aws-ec2-instance-setup)
  - [Step 2: Install LAMP Stack](#step-2-install-lamp-stack)
  - [Step 3: Database Setup](#step-3-database-setup)
  - [Step 4: Deploy Application Files](#step-4-deploy-application-files)
  - [Step 5: Configure Apache](#step-5-configure-apache)
  - [Step 6: Testing](#step-6-testing)
- [How It Works](#how-it-works)
- [API Endpoints](#api-endpoints)
- [Troubleshooting](#troubleshooting)
- [Academic Viva Questions & Answers](#academic-viva-questions--answers)

---

## ✨ Features

- **Interactive 3×3 Tic Tac Toe board** with smooth animations
- **Two-player gameplay** (X and O take turns)
- **Win detection** for all possible winning combinations
- **Draw detection** when board is full with no winner
- **Score tracking** across multiple games
- **Game history** with timestamps stored in MySQL database
- **Responsive design** that works on desktop and mobile
- **Backend API** using PHP to handle game results
- **MySQL database** integration for persistent storage

---

## 🛠 Technologies Used

### Frontend
- **HTML5** - Structure and layout
- **CSS3** - Styling with gradients, animations, and responsive design
- **JavaScript (Vanilla)** - Game logic and API communication

### Backend
- **PHP 7.4+** - Server-side processing
- **MySQL 8.0** - Database management

### Infrastructure
- **AWS EC2** - Cloud hosting (Ubuntu 20.04/22.04 LTS)
- **Apache 2.4** - Web server
- **LAMP Stack** - Linux, Apache, MySQL, PHP

---

## 📁 Project Structure

```
Tic Tac Toe/
├── index.html              # Main HTML file
├── style.css               # CSS styling
├── script.js               # Frontend JavaScript logic
├── config.php              # Database configuration
├── save_game.php           # API endpoint to save game results
├── get_history.php         # API endpoint to retrieve game history
├── database_setup.sql      # SQL script for database setup
├── setup.sh                # Automated setup script for EC2
└── README.md               # This file
```

---

## 📋 Prerequisites

Before starting, ensure you have:

1. **AWS Account** - Free tier eligible
2. **SSH Client** - PuTTY (Windows) or Terminal (Mac/Linux)
3. **Basic knowledge** of Linux commands
4. **EC2 Key Pair** - For SSH access

---

## 🚀 Deployment Guide

### Step 1: AWS EC2 Instance Setup

#### 1.1 Launch EC2 Instance

1. Log in to [AWS Console](https://aws.amazon.com/console/)
2. Navigate to **EC2 Dashboard**
3. Click **Launch Instance**

#### 1.2 Configure Instance

| Setting | Value |
|---------|-------|
| **Name** | TicTacToe-Server |
| **AMI** | Ubuntu Server 22.04 LTS |
| **Instance Type** | t2.micro (Free tier) |
| **Key Pair** | Create new or use existing |
| **Storage** | 8 GB gp3 |

#### 1.3 Configure Security Group

Create a new security group with the following rules:

| Type | Protocol | Port | Source | Description |
|------|----------|------|--------|-------------|
| SSH | TCP | 22 | My IP | SSH access |
| HTTP | TCP | 80 | 0.0.0.0/0 | Web access |
| HTTPS | TCP | 443 | 0.0.0.0/0 | Secure web access |

#### 1.4 Launch & Connect

1. Click **Launch Instance**
2. Wait for instance state to be **Running**
3. Note down your **Public IPv4 address**
4. Connect via SSH:

**For Mac/Linux:**
```bash
chmod 400 your-key.pem
ssh -i your-key.pem ubuntu@YOUR_EC2_PUBLIC_IP
```

**For Windows (PowerShell):**
```powershell
ssh -i your-key.pem ubuntu@YOUR_EC2_PUBLIC_IP
```

---

### Step 2: Install LAMP Stack

Once connected to your EC2 instance via SSH:

#### 2.1 Update System Packages

```bash
sudo apt update
sudo apt upgrade -y
```

#### 2.2 Install Apache Web Server

```bash
# Install Apache
sudo apt install apache2 -y

# Start Apache
sudo systemctl start apache2

# Enable Apache to start on boot
sudo systemctl enable apache2

# Check Apache status
sudo systemctl status apache2
```

**Verify:** Open `http://YOUR_EC2_PUBLIC_IP` in browser. You should see the Apache2 default page.

#### 2.3 Install MySQL Server

```bash
# Install MySQL
sudo apt install mysql-server -y

# Start MySQL
sudo systemctl start mysql

# Enable MySQL to start on boot
sudo systemctl enable mysql

# Secure MySQL installation
sudo mysql_secure_installation
```

**During mysql_secure_installation:**
- Set root password: **Yes** (choose a strong password)
- Remove anonymous users: **Yes**
- Disallow root login remotely: **Yes**
- Remove test database: **Yes**
- Reload privilege tables: **Yes**

#### 2.4 Install PHP

```bash
# Install PHP and required modules
sudo apt install php libapache2-mod-php php-mysql -y

# Verify PHP installation
php -v

# Create PHP info file to test
echo "<?php phpinfo(); ?>" | sudo tee /var/www/html/info.php
```

**Verify:** Open `http://YOUR_EC2_PUBLIC_IP/info.php` in browser to see PHP info page.

#### 2.5 Configure Apache for PHP

```bash
# Edit Apache configuration to prefer PHP files
sudo nano /etc/apache2/mods-enabled/dir.conf
```

Move `index.php` to the first position:
```apache
<IfModule mod_dir.c>
    DirectoryIndex index.php index.html index.cgi index.pl index.xhtml index.htm
</IfModule>
```

Save and exit (`Ctrl+X`, then `Y`, then `Enter`)

```bash
# Restart Apache
sudo systemctl restart apache2
```

---

### Step 3: Database Setup

#### 3.1 Access MySQL

```bash
sudo mysql -u root -p
```

Enter the root password you set during `mysql_secure_installation`.

#### 3.2 Create Database and User

**Option A: Manual Setup (Recommended for learning)**

```sql
-- Create database
CREATE DATABASE IF NOT EXISTS tictactoe_db;

-- Use the database
USE tictactoe_db;

-- Create table
CREATE TABLE IF NOT EXISTS game_results (
    id INT AUTO_INCREMENT PRIMARY KEY,
    result VARCHAR(50) NOT NULL,
    played_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_played_at (played_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Create user (replace 'YourStrongPassword123!' with your password)
CREATE USER IF NOT EXISTS 'tictactoe_user'@'localhost' IDENTIFIED BY 'YourStrongPassword123!';

-- Grant privileges
GRANT SELECT, INSERT ON tictactoe_db.* TO 'tictactoe_user'@'localhost';

-- Apply changes
FLUSH PRIVILEGES;

-- Verify table creation
DESCRIBE game_results;

-- Exit MySQL
EXIT;
```

**Option B: Use SQL Script**

Upload the `database_setup.sql` file to your EC2 instance, then:

```bash
# Edit the SQL file to set your password
nano database_setup.sql
# Change 'your_password_here' to your actual password

# Run the script
sudo mysql -u root -p < database_setup.sql
```

#### 3.3 Verify Database Setup

```bash
sudo mysql -u root -p
```

```sql
USE tictactoe_db;
SHOW TABLES;
SELECT * FROM game_results;
EXIT;
```

---

### Step 4: Deploy Application Files

#### 4.1 Navigate to Web Root

```bash
cd /var/www/html
```

#### 4.2 Remove Default Apache Page

```bash
sudo rm index.html
```

#### 4.3 Upload Project Files

**Option A: Create Files Manually**

Create each file using nano:

```bash
sudo nano index.html
# Paste the HTML content, then Ctrl+X, Y, Enter

sudo nano style.css
# Paste the CSS content, then Ctrl+X, Y, Enter

sudo nano script.js
# Paste the JavaScript content, then Ctrl+X, Y, Enter

sudo nano config.php
# Paste the PHP config content, then Ctrl+X, Y, Enter

sudo nano save_game.php
# Paste the save_game.php content, then Ctrl+X, Y, Enter

sudo nano get_history.php
# Paste the get_history.php content, then Ctrl+X, Y, Enter
```

**Option B: Use SCP (From Your Local Machine)**

```bash
# From your local machine (in the project directory)
scp -i your-key.pem *.html *.css *.js *.php ubuntu@YOUR_EC2_PUBLIC_IP:/tmp/

# Then on EC2, move files
sudo mv /tmp/*.html /tmp/*.css /tmp/*.js /tmp/*.php /var/www/html/
```

**Option C: Use Git**

```bash
cd /var/www/html
sudo apt install git -y
sudo git clone YOUR_GITHUB_REPO_URL .
```

#### 4.4 Configure Database Connection

```bash
sudo nano /var/www/html/config.php
```

Update the password in config.php:
```php
define('DB_PASS', 'YourStrongPassword123!'); // Use the password you set earlier
```

#### 4.5 Set Permissions

```bash
sudo chown -R www-data:www-data /var/www/html/
sudo chmod -R 755 /var/www/html/
```

---

### Step 5: Configure Apache

#### 5.1 Enable Rewrite Module (Optional but recommended)

```bash
sudo a2enmod rewrite
sudo systemctl restart apache2
```

#### 5.2 Configure Virtual Host (Optional)

```bash
sudo nano /etc/apache2/sites-available/000-default.conf
```

Ensure DocumentRoot is set to `/var/www/html`:
```apache
DocumentRoot /var/www/html
```

#### 5.3 Restart Apache

```bash
sudo systemctl restart apache2
```

---

### Step 6: Testing

#### 6.1 Test Application

1. Open your browser
2. Navigate to: `http://YOUR_EC2_PUBLIC_IP`
3. You should see the Tic Tac Toe game

#### 6.2 Test Gameplay

1. **Play a game** - Click cells to place X and O
2. **Complete a game** - Get three in a row or fill the board
3. **Check database** - Verify the result was saved

```bash
# On EC2, check database
sudo mysql -u root -p
```

```sql
USE tictactoe_db;
SELECT * FROM game_results ORDER BY played_at DESC LIMIT 5;
EXIT;
```

#### 6.3 Test Game History

- The "Recent Games" section should display your played games
- Refresh the page to see updated history

#### 6.4 Check Apache Logs (If Issues Occur)

```bash
# Error logs
sudo tail -f /var/log/apache2/error.log

# Access logs
sudo tail -f /var/log/apache2/access.log
```

---

## 🎮 How It Works

### Game Flow

1. **User Interface**: Player clicks a cell on the 3×3 board
2. **Game Logic**: JavaScript validates the move and updates the board
3. **Win/Draw Detection**: JavaScript checks for winning combinations or draw
4. **API Call**: When game ends, JavaScript sends POST request to `save_game.php`
5. **Database Storage**: PHP validates and stores result in MySQL
6. **History Retrieval**: Page loads game history via GET request to `get_history.php`

### Architecture Diagram

```
┌─────────────┐     HTTP      ┌──────────────┐     SQL      ┌──────────┐
│   Browser   │────────────────│  Apache+PHP  │──────────────│  MySQL   │
│  (Frontend) │   POST/GET     │  (Backend)   │   Queries    │   (DB)   │
└─────────────┘                └──────────────┘              └──────────┘
     │                              │                              │
     │ 1. User plays game           │                              │
     │ 2. POST /save_game.php       │                              │
     │────────────────────────────> │ 3. INSERT game_results       │
     │                              │──────────────────────────────>│
     │                              │ 4. Success response          │
     │ 5. JSON response            │<──────────────────────────────│
     │<────────────────────────────│                              │
     │ 6. GET /get_history.php      │                              │
     │────────────────────────────> │ 7. SELECT game_results       │
     │                              │──────────────────────────────>│
     │ 8. Games list               │ 9. Results                   │
     │<────────────────────────────│<──────────────────────────────│
```

---

## 📡 API Endpoints

### 1. Save Game Result

**Endpoint:** `POST /save_game.php`

**Request:**
```http
POST /save_game.php HTTP/1.1
Content-Type: application/x-www-form-urlencoded

result=Player X wins
```

**Response:**
```json
{
  "success": true,
  "message": "Game result saved successfully",
  "game_id": 123
}
```

**Valid Results:**
- `Player X wins`
- `Player O wins`
- `Draw`

### 2. Get Game History

**Endpoint:** `GET /get_history.php`

**Request:**
```http
GET /get_history.php?limit=10 HTTP/1.1
```

**Response:**
```json
{
  "success": true,
  "games": [
    {
      "id": 123,
      "result": "Player X wins",
      "played_at": "2026-01-04 15:30:00"
    }
  ],
  "count": 1
}
```

---

## 🔧 Troubleshooting

### Issue 1: Cannot Connect to EC2

**Solution:**
- Check Security Group allows SSH (port 22) from your IP
- Verify EC2 instance is running
- Ensure key file has correct permissions: `chmod 400 your-key.pem`

### Issue 2: Apache Not Working

```bash
# Check Apache status
sudo systemctl status apache2

# Restart Apache
sudo systemctl restart apache2

# Check for errors
sudo apache2ctl configtest
```

### Issue 3: Database Connection Failed

**Solution:**
- Verify MySQL is running: `sudo systemctl status mysql`
- Check credentials in `config.php`
- Test database connection:
```bash
mysql -u tictactoe_user -p tictactoe_db
```

### Issue 4: Permission Denied Errors

```bash
# Fix file permissions
sudo chown -R www-data:www-data /var/www/html/
sudo chmod -R 755 /var/www/html/
```

### Issue 5: Game History Not Loading

**Solution:**
- Check browser console for JavaScript errors (F12)
- Verify `get_history.php` is accessible
- Check Apache error logs: `sudo tail -f /var/log/apache2/error.log`

### Issue 6: PHP Not Working

```bash
# Verify PHP is installed
php -v

# Check PHP module is loaded in Apache
sudo apachectl -M | grep php

# If not loaded, enable it
sudo a2enmod php7.4  # or php8.1 depending on version
sudo systemctl restart apache2
```

---

## 🎓 Academic Viva Questions & Answers

### General Questions

**Q1: What is the purpose of this project?**

**A:** This project demonstrates a full-stack web application using the LAMP stack. It showcases frontend-backend communication, database integration, and cloud deployment on AWS EC2. The game serves as a practical example of REST API implementation.

**Q2: Why did you choose LAMP stack?**

**A:** LAMP (Linux, Apache, MySQL, PHP) is a proven, stable, and widely-used technology stack. It's:
- Open-source and free
- Well-documented with strong community support
- Suitable for educational purposes
- Industry-standard for web hosting

**Q3: What is the role of each technology?**

**A:**
- **Linux (Ubuntu)**: Operating system providing the foundation
- **Apache**: Web server handling HTTP requests
- **MySQL**: Database storing game results persistently
- **PHP**: Server-side language processing requests and database operations

### Frontend Questions

**Q4: How does the game detect a win?**

**A:** The JavaScript code checks 8 winning combinations (3 rows, 3 columns, 2 diagonals) after each move. It compares the values at the winning combination indices. If all three positions contain the same symbol (X or O), that player wins.

**Q5: How does the frontend communicate with backend?**

**A:** Using the Fetch API to make HTTP requests:
- **POST request** to `save_game.php` sends game results
- **GET request** to `get_history.php` retrieves game history
- Data is exchanged in JSON format

**Q6: What is AJAX and how is it used here?**

**A:** AJAX (Asynchronous JavaScript and XML) allows updating parts of a web page without reloading. We use the Fetch API (modern AJAX) to:
- Send game results to server asynchronously
- Load game history without page refresh
- Provide smooth user experience

### Backend Questions

**Q7: Explain the save_game.php workflow**

**A:**
1. Receives POST request with game result
2. Validates the result value
3. Connects to MySQL database
4. Prepares SQL statement with parameterized query
5. Executes INSERT query
6. Returns JSON response with success/failure status

**Q8: What are prepared statements and why use them?**

**A:** Prepared statements separate SQL code from data, preventing SQL injection attacks. The query structure is sent first, then parameters are bound separately. This ensures user input can't modify the SQL query structure.

**Q9: How do you handle database errors?**

**A:** Multiple layers of error handling:
- Connection errors caught in `getDBConnection()`
- Query errors checked after execution
- All errors returned as JSON responses
- PHP error logs maintained by Apache

### Database Questions

**Q10: Explain the database schema**

**A:**
```sql
game_results table:
- id: Primary key, auto-increment
- result: VARCHAR(50) storing game outcome
- played_at: TIMESTAMP of when game was played
- INDEX on played_at for faster sorting
```

**Q11: Why create a separate database user?**

**A:** Security principle of least privilege. The `tictactoe_user` only has SELECT and INSERT permissions, not DROP or DELETE. If the application is compromised, damage is limited.

**Q12: What is database indexing and why use it?**

**A:** An index is a data structure that improves query speed. We index `played_at` because we frequently query recent games ordered by time. This makes sorting much faster on large datasets.

### AWS & Deployment Questions

**Q13: What is EC2?**

**A:** EC2 (Elastic Compute Cloud) is AWS's virtual server service. It provides scalable computing capacity in the cloud, allowing us to run applications without maintaining physical hardware.

**Q14: What are Security Groups?**

**A:** Virtual firewalls controlling inbound and outbound traffic to EC2 instances. They specify which ports and IP addresses can access the server. We allow SSH (22) and HTTP (80).

**Q15: How does Apache serve the application?**

**A:** Apache listens on port 80 for HTTP requests. When a request arrives:
1. Apache receives the request
2. For HTML/CSS/JS files, Apache serves them directly
3. For PHP files, Apache passes them to PHP interpreter
4. PHP executes code and returns output to Apache
5. Apache sends response to client

### Security Questions

**Q16: What security measures are implemented?**

**A:**
- Prepared statements prevent SQL injection
- Database user has limited privileges
- Input validation on both frontend and backend
- HTTPS can be added with SSL certificate
- Security Group restricts server access
- Password not stored in version control

**Q17: How would you add HTTPS?**

**A:**
```bash
# Install Certbot
sudo apt install certbot python3-certbot-apache

# Get SSL certificate
sudo certbot --apache -d yourdomain.com

# Auto-renewal
sudo certbot renew --dry-run
```

### Advanced Questions

**Q18: How would you scale this application?**

**A:**
- Use Elastic Load Balancer for multiple EC2 instances
- Move database to RDS for managed MySQL
- Use CloudFront CDN for static assets
- Implement caching with Redis
- Use Auto Scaling groups

**Q19: What improvements could be made?**

**A:**
- User authentication and profiles
- Multiplayer over WebSockets
- AI opponent using minimax algorithm
- Leaderboard and statistics
- Mobile app version
- Replay game history feature

**Q20: Explain the difference between GET and POST**

**A:**
- **GET**: Retrieves data, parameters in URL, idempotent, cacheable
- **POST**: Submits data, parameters in body, not idempotent, not cached

We use GET for fetching history (read-only) and POST for saving games (modifies data).

---

## 📝 Additional Notes

### Cost Considerations

- **AWS Free Tier**: 750 hours/month of t2.micro (enough for 24/7 operation)
- After free tier: ~$8-10/month for t2.micro
- Monitor usage in AWS Billing Dashboard

### Maintenance

```bash
# Update system packages regularly
sudo apt update && sudo apt upgrade -y

# Backup database
mysqldump -u root -p tictactoe_db > backup.sql

# Monitor disk space
df -h

# Monitor Apache logs
sudo tail -f /var/log/apache2/error.log
```

### Performance Optimization

```bash
# Enable Apache caching
sudo a2enmod expires
sudo a2enmod headers

# Compress responses
sudo a2enmod deflate
```

### Domain Name (Optional)

To use a custom domain instead of IP:

1. Purchase domain (e.g., from Route 53, GoDaddy)
2. Create A record pointing to EC2 IP
3. Update Apache VirtualHost configuration
4. Get SSL certificate with Let's Encrypt

---

## 👨‍💻 Author

This project was created for academic purposes to demonstrate full-stack web development and cloud deployment concepts.

## 📄 License

This project is open-source and available for educational purposes.

## 🙏 Acknowledgments

- AWS Documentation
- PHP MySQL Documentation
- MDN Web Docs
- Apache HTTP Server Documentation

---

## 📞 Support

For issues or questions:
1. Check the Troubleshooting section
2. Review Apache/MySQL logs
3. Consult AWS EC2 documentation
4. Check PHP error logs: `sudo tail -f /var/log/apache2/error.log`

---

**Good luck with your deployment and viva! 🚀**
