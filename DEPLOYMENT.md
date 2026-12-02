# FREISM 4B – EC2 Deployment Guide (Ubuntu 24.04, t3.micro)

## 0. Use this with YOUR real project
This repo is a stand-in. Two ways:
- **A (easiest):** use this repo as-is (create a new GitHub repo and push it).
- **B (required by the task if your CAPSTONE/ELDROID is a frontend):** copy `src/main.js`, `src/style.css`,
  `public/members/` and the landing-page markup from `index.html` into your real project's branch.
  If your project is React/Next, build the same content as a Landing component.

## 1. Git (local PC)
```bash
git clone <your-repo-url> && cd <repo>
git switch -c feat/freism-ec2
# edit members in src/main.js, drop photos in public/members/ (jpg/png), update paths
git add .
git commit -m "feat: prepare frontend for FREISM EC2 deployment"
git push -u origin feat/freism-ec2
git branch -v        # SCREENSHOT x4: branch, commit, push, branch -v
```
Never merge to main.

## 2. AWS console
1. **Key pair**: EC2 > Key Pairs > Create (name `freism-key`, RSA, .pem). Save it safely. SCREENSHOT name.
2. **Launch instance**: Ubuntu Server 24.04, **t3.micro**, key `freism-key`, new security group.
3. **Security group inbound** (only these):
   - SSH 22 – Source: **My IP**
   - HTTP 80 – Source: 0.0.0.0/0
   (443 only if you add HTTPS; no extra ports.)
4. **Elastic IP**: EC2 > Elastic IPs > Allocate > Associate with your instance. SCREENSHOT.
5. Screenshot the instance (type, OS, running).

## 3. SSH in (from your PC)
```bash
chmod 400 freism-key.pem
ssh -i freism-key.pem ubuntu@<ELASTIC_IP>
```

## 4. On the server
```bash
sudo apt update && sudo apt install -y git curl
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
sudo npm install -g serve                 # serve lives at /usr/bin/serve? check: which serve

# non-root service account + app dir
sudo useradd --system --home /opt/freism --shell /usr/sbin/nologin freism
sudo mkdir -p /opt/freism && sudo chown ubuntu:ubuntu /opt/freism
git clone <your-repo-url> /opt/freism/app
cd /opt/freism/app
git fetch origin
git switch feat/freism-ec2
git branch -v                             # SCREENSHOT (task 7)
npm install                               # SCREENSHOT
npm run build                             # SCREENSHOT
sudo chown -R freism:freism /opt/freism
```
If `which serve` is not `/usr/bin/serve` (often `/usr/local/bin/serve`), edit `ExecStart` in the service file.

## 5. systemd service
```bash
sudo cp deploy/freism-frontend.service /etc/systemd/system/
cat /etc/systemd/system/freism-frontend.service       # SCREENSHOT
sudo systemctl daemon-reload
sudo systemctl enable --now freism-frontend.service
sudo systemctl status freism-frontend.service          # SCREENSHOT active (running)
sudo systemctl is-enabled freism-frontend.service      # SCREENSHOT "enabled"
sudo systemctl restart freism-frontend.service
curl -I http://localhost                               # expect 200
```

## 6. Public test
Open `http://<ELASTIC_IP>` on your phone using mobile data. Screenshot. Then `exit` SSH, reload the page
to prove it stays up (screenshot again). Optionally `sudo reboot` and re-check.

## Troubleshooting
- `journalctl -u freism-frontend -e` for logs
- Can't reach from outside: security group port 80 rule, service listening on 0.0.0.0 (`ss -tlnp`),
  no Elastic IP / wrong IP, ufw (`sudo ufw status`), `https://` typed instead of `http://`.
- Permission denied (publickey): wrong user (`ubuntu`), key perms (chmod 400), wrong key.
- Updating after a change: `git pull && npm run build && sudo systemctl restart freism-frontend`.

## Cost
Release the Elastic IP, terminate instance after grading (idle EIPs and public IPv4 are billed).
