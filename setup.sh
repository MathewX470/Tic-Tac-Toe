#!/bin/bash

# Tic Tac Toe - Automated Setup Script for AWS EC2 (Ubuntu)
# This script automates the installation and configuration of the LAMP stack
# and deployment of the Tic Tac Toe application

set -e  # Exit on any error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored messages
print_message() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

# Check if running as root
if [[ $EUID -eq 0 ]]; then
   print_error "This script should not be run as root. Run without sudo."
   exit 1
fi

print_message "Starting Tic Tac Toe application setup..."
echo ""

# Step 1: Update system
print_message "Step 1/7: Updating system packages..."
sudo apt update
sudo apt upgrade -y

# Step 2: Install Apache
print_message "Step 2/7: Installing Apache web server..."
sudo apt install apache2 -y
sudo systemctl start apache2
sudo systemctl enable apache2
print_message "Apache installed and started successfully"

# Step 3: Install MySQL
print_message "Step 3/7: Installing MySQL server..."
sudo apt install mysql-server -y
sudo systemctl start mysql
sudo systemctl enable mysql
print_message "MySQL installed and started successfully"

# Step 4: Install PHP
print_message "Step 4/7: Installing PHP and required modules..."
sudo apt install php libapache2-mod-php php-mysql -y
php -v
print_message "PHP installed successfully"

# Step 5: Configure Apache for PHP
print_message "Step 5/7: Configuring Apache..."
sudo sed -i 's/DirectoryIndex.*/DirectoryIndex index.php index.html index.cgi index.pl index.xhtml index.htm/' /etc/apache2/mods-enabled/dir.conf
sudo systemctl restart apache2
print_message "Apache configured for PHP"

# Step 6: Set up file permissions
print_message "Step 6/7: Setting up file permissions..."
sudo chown -R www-data:www-data /var/www/html/
sudo chmod -R 755 /var/www/html/
print_message "File permissions set correctly"

# Step 7: Display next steps
print_message "Step 7/7: LAMP stack installation completed!"
echo ""
print_warning "IMPORTANT: Next steps to complete manually:"
echo ""
echo "1. Secure MySQL installation:"
echo "   sudo mysql_secure_installation"
echo ""
echo "2. Set up the database:"
echo "   sudo mysql -u root -p"
echo "   Then run the SQL commands from database_setup.sql"
echo ""
echo "3. Upload your project files to /var/www/html/"
echo ""
echo "4. Edit config.php with your database password:"
echo "   sudo nano /var/www/html/config.php"
echo ""
echo "5. Test the application:"
echo "   http://$(curl -s ifconfig.me)"
echo ""
print_message "Setup script completed successfully!"
print_message "Check the README.md for detailed deployment instructions."
