# Hostinger KVM 1 deployment

This project is an ASP.NET Core .NET 9 application with PostgreSQL. A KVM 1 VPS is a self-managed server, so the server software, firewall, updates, backups, and HTTPS must be configured on the VPS.

## 1. Prepare the VPS

Use Ubuntu 24.04 LTS if it is available in the Hostinger OS/template selector. In Hostinger hPanel, open **VPS → Manage → Overview → Web Console**. The Web Console is the easiest first connection. You can also use Windows PowerShell with the SSH command shown on the VPS page.

Update the server and install the basic packages:

```bash
apt update && apt upgrade -y
apt install -y git nginx postgresql postgresql-contrib ufw certbot python3-certbot-nginx
```

Install the .NET SDK used to publish this project and the ASP.NET Core 9 runtime used to run it. Microsoft recommends the ASP.NET Core runtime for running an ASP.NET Core app:

```bash
apt install -y software-properties-common
add-apt-repository ppa:dotnet/backports -y
apt update
apt install -y dotnet-sdk-10.0 aspnetcore-runtime-9.0
dotnet --info
```

If the selected Ubuntu image already provides these packages, the backports step can be skipped. The project currently targets `net9.0` and its `global.json` selects the .NET 10 SDK for publishing, so both the .NET 10 SDK and .NET 9 runtime are installed here.

## 2. Create the PostgreSQL database

Create a separate application user. Do not use the PostgreSQL `postgres` superuser for the website:

```bash
sudo -u postgres psql
```

Run these SQL commands inside `psql`, replacing the password with a new strong password:

```sql
CREATE USER khittoktun_app WITH PASSWORD 'CHANGE_THIS_DB_PASSWORD';
CREATE DATABASE khittoktun OWNER khittoktun_app;
\q
```

The application creates its tables and starter schema on first startup. Keep PostgreSQL listening locally; the application and database are on the same VPS, so port 5432 does not need to be public.

## 3. Download and publish the project

```bash
mkdir -p /var/www
git clone https://github.com/SwanKhant/KTKhitTaukTun.git /var/www/khittoktun
cd /var/www/khittoktun
dotnet restore
dotnet publish -c Release -o /var/www/khittoktun-publish
chown -R www-data:www-data /var/www/khittoktun-publish
```

## 4. Add private production settings

Create the directory and copy the template from this repository:

```bash
mkdir -p /etc/khittoktun
cp /var/www/khittoktun/deploy/khittoktun.env.example /etc/khittoktun/khittoktun.env
nano /etc/khittoktun/khittoktun.env
```

Replace all `CHANGE_ME` values. Use different strong passwords for the database, admin, and super-admin accounts. Protect the file:

```bash
chown root:root /etc/khittoktun/khittoktun.env
chmod 600 /etc/khittoktun/khittoktun.env
```

The password values are intentionally outside GitHub. The server environment overrides the placeholder in `appsettings.json`.

## 5. Create the system service

```bash
cp /var/www/khittoktun/deploy/khittoktun.service /etc/systemd/system/khittoktun.service
systemctl daemon-reload
systemctl enable --now khittoktun
systemctl status khittoktun --no-pager
```

Check the application locally on the VPS before configuring the domain:

```bash
curl -I http://127.0.0.1:5000/
journalctl -u khittoktun -n 100 --no-pager
```

## 6. Configure Nginx and the domain

In your domain DNS, create these records pointing to the VPS IPv4 address:

```text
@      A      YOUR_VPS_IP
www    A      YOUR_VPS_IP
```

Copy the Nginx configuration and replace `your-domain.com` with your real domain:

```bash
mkdir -p /var/www/certbot
cp /var/www/khittoktun/deploy/nginx.conf /etc/nginx/sites-available/khittoktun
nano /etc/nginx/sites-available/khittoktun
ln -s /etc/nginx/sites-available/khittoktun /etc/nginx/sites-enabled/khittoktun
rm -f /etc/nginx/sites-enabled/default
nginx -t
systemctl reload nginx
```

Issue the free Let's Encrypt certificate after DNS points to the VPS:

```bash
certbot --nginx -d your-domain.com -d www.your-domain.com
certbot renew --dry-run
```

Open these URLs after HTTPS is active:

```text
https://your-domain.com/
https://your-domain.com/login
https://your-domain.com/AdminPortal
```

## 7. Configure the firewall

Allow SSH, HTTP, and HTTPS. Keep PostgreSQL private:

```bash
ufw allow OpenSSH
ufw allow 'Nginx Full'
ufw enable
ufw status
```

If Hostinger's VPS firewall is enabled in hPanel, allow TCP ports 22, 80, and 443 there as well. Do not open port 5432 to the internet.

## 8. Deploy future GitHub changes

After pushing changes to `main`:

```bash
cd /var/www/khittoktun
git pull origin main
dotnet publish -c Release -o /var/www/khittoktun-publish
chown -R www-data:www-data /var/www/khittoktun-publish
systemctl restart khittoktun
systemctl status khittoktun --no-pager
```

## Troubleshooting

```bash
systemctl status khittoktun --no-pager
journalctl -u khittoktun -f
nginx -t
systemctl status nginx --no-pager
sudo -u postgres psql -d khittoktun -c '\dt'
```

Common causes:

- `password authentication failed`: check `ConnectionStrings__DefaultConnection` in `/etc/khittoktun/khittoktun.env`.
- `502 Bad Gateway`: check `systemctl status khittoktun` and confirm the app is listening on `127.0.0.1:5000`.
- HTTPS not working: check DNS, ports 80/443, and run `certbot renew --dry-run`.
- Login account errors: check that `Admin__Password` and `SuperAdmin__Password` are set and inspect `journalctl -u khittoktun`.
