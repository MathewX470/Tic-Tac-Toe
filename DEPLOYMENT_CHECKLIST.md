# Deployment Checklist

## Pre-Deployment

- [ ] AWS account created
- [ ] EC2 instance launched (t2.micro, Ubuntu 22.04)
- [ ] Security groups configured (ports 22, 80, 443)
- [ ] SSH key pair downloaded and secured
- [ ] Can connect to EC2 instance via SSH

## LAMP Stack Installation

- [ ] System packages updated (`apt update && apt upgrade`)
- [ ] Apache installed and running
- [ ] MySQL installed and running
- [ ] PHP installed and working
- [ ] PHP info page accessible
- [ ] Apache configured to prefer PHP files

## Database Setup

- [ ] MySQL secured (`mysql_secure_installation`)
- [ ] Root password set
- [ ] Database created (`tictactoe_db`)
- [ ] Table created (`game_results`)
- [ ] Database user created (`tictactoe_user`)
- [ ] Permissions granted
- [ ] Database connection tested

## Application Deployment

- [ ] Old Apache default page removed
- [ ] `index.html` uploaded
- [ ] `style.css` uploaded
- [ ] `script.js` uploaded
- [ ] `config.php` uploaded and configured
- [ ] `save_game.php` uploaded
- [ ] `get_history.php` uploaded
- [ ] Database password updated in `config.php`
- [ ] File permissions set (`chown www-data:www-data`)
- [ ] File permissions verified (`chmod 755`)

## Testing

- [ ] Application loads in browser
- [ ] Can play a game
- [ ] Win detection works
- [ ] Draw detection works
- [ ] Reset button works
- [ ] New game button works
- [ ] Game results saved to database
- [ ] Game history loads correctly
- [ ] No JavaScript errors in console
- [ ] No PHP errors in Apache logs

## Security & Optimization

- [ ] `.gitignore` added (if using git)
- [ ] Sensitive files not exposed
- [ ] Apache security headers configured
- [ ] File permissions secure
- [ ] Database user has minimal privileges
- [ ] Prepared statements used (SQL injection protection)

## Optional Enhancements

- [ ] Custom domain configured
- [ ] SSL certificate installed (HTTPS)
- [ ] Apache compression enabled
- [ ] Apache caching enabled
- [ ] Firewall configured
- [ ] Automatic backups set up
- [ ] Monitoring/alerting configured

## Documentation

- [ ] README.md reviewed
- [ ] Public IP address noted
- [ ] Database credentials documented (securely)
- [ ] Deployment steps documented
- [ ] Troubleshooting guide reviewed

## Viva Preparation

- [ ] Can explain LAMP stack
- [ ] Can explain frontend-backend communication
- [ ] Can explain database schema
- [ ] Can explain security measures
- [ ] Can demonstrate the application
- [ ] Can access and query database
- [ ] Can explain Apache/PHP/MySQL configuration
- [ ] Can troubleshoot common issues

## Final Checks

- [ ] Application accessible from external network
- [ ] All features working correctly
- [ ] No errors in logs
- [ ] Performance acceptable
- [ ] Ready for demonstration

---

**Date Completed:** _______________

**Deployed By:** _______________

**Public IP:** _______________

**Notes:**
_______________________________________________
_______________________________________________
_______________________________________________
