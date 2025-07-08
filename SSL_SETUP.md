# SSL Certificate Setup for car-market-global.ru

## Option 1: Let's Encrypt (Recommended - Free)

### Install Certbot
```bash
# Ubuntu/Debian
sudo apt update
sudo apt install certbot python3-certbot-nginx

# CentOS/RHEL
sudo yum install certbot python3-certbot-nginx
```

### Get SSL Certificate
```bash
# Stop nginx if running
sudo systemctl stop nginx

# Get certificate
sudo certbot certonly --standalone -d car-market-global.ru -d www.car-market-global.ru

# Certificates will be saved to:
# /etc/letsencrypt/live/car-market-global.ru/fullchain.pem
# /etc/letsencrypt/live/car-market-global.ru/privkey.pem
```

### Setup Auto-renewal
```bash
# Test renewal
sudo certbot renew --dry-run

# Add to crontab for automatic renewal
echo "0 12 * * * /usr/bin/certbot renew --quiet" | sudo crontab -
```

### Update nginx.conf with actual certificate paths
```nginx
ssl_certificate /etc/letsencrypt/live/car-market-global.ru/fullchain.pem;
ssl_certificate_key /etc/letsencrypt/live/car-market-global.ru/privkey.pem;
```

## Option 2: Self-signed Certificate (For Testing)

```bash
# Create SSL directory
mkdir -p ssl

# Generate self-signed certificate
openssl req -x509 -nodes -days 365 -newkey rsa:2048 \
  -keyout ssl/car-market-global.ru.key \
  -out ssl/car-market-global.ru.crt \
  -subj "/C=RU/ST=Moscow/L=Moscow/O=Car Market Global/CN=car-market-global.ru"
```

## Option 3: Commercial SSL Certificate

1. Purchase SSL certificate from a CA (e.g., DigiCert, GoDaddy, etc.)
2. Generate CSR (Certificate Signing Request)
3. Submit CSR to CA
4. Download certificate files
5. Place certificate files in the ssl/ directory

## Docker Volume Mounting

Update docker-compose.production.yml nginx volumes:
```yaml
volumes:
  - ./nginx.conf:/etc/nginx/conf.d/default.conf
  - /etc/letsencrypt:/etc/letsencrypt  # For Let's Encrypt
  # OR
  - ./ssl:/etc/ssl  # For self-signed or commercial certificates
```
