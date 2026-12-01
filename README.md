---
title: Sentinel — File Integrity Monitor
emoji: "\U0001F6E1"
colorFrom: blue
colorTo: indigo
sdk: docker
app_port: 7860
pinned: false
---

# Sentinel — File Integrity Monitor

A responsive, bilingual (English/Kazakh/Russian) file-integrity web application. Flask serves the interface and protected API; SQLAlchemy stores accounts, file metadata, SHA-256 baselines and an append-only activity history. Uploaded content is stored outside the public web directory.

## Architecture

- **Browser:** HTML, CSS and JavaScript dashboard, responsive navigation, charts, upload/search/download, audit CSV export and language selection.
- **Application:** Flask, Flask-Login with signed HttpOnly session cookies, Flask-WTF CSRF protection, role checks and server-side validation.
- **Persistence:** SQLite for local development; PostgreSQL through `DATABASE_URL` for deployment. Uploaded files live in `DATA_DIR/files`.
- **Integrity:** SHA-256 is calculated at upload and compared with each file's immutable original hash. A background scanner checks files every 60 seconds; scans can also be run on demand.
- **Attribution:** User-initiated changes are recorded with the authenticated account. Files altered or removed outside the application are attributed to `UNKNOWN / Белгісіз`, never to the user who happened to trigger a scan.

## Run locally

Requirements: Python 3.10+.

```powershell
cd "C:\path\to\Praktik 3"
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
Copy-Item .env.example .env
```

Set a private, random `SECRET_KEY` in `.env` before use beyond a local demo. PowerShell example:

```powershell
$env:SECRET_KEY = python -c "import secrets; print(secrets.token_urlsafe(48))"
python app.py
```

Open [http://127.0.0.1:5000](http://127.0.0.1:5000). For another device on the same trusted network, open `http://<computer-LAN-IP>:5000`; allow the port only on the private network. The server binds to `0.0.0.0` for deployment/container use.

Locally, the **first registered account is an administrator**; subsequent registrations have the user role. For public deployments, configure an `ADMIN_SETUP_TOKEN` and set `ALLOW_FIRST_USER_ADMIN=0`. Only a registrant with the one-time setup token can create the first administrator; subsequent registrations have the user role. Users can access shared files after signing in; only an owner or administrator can delete a file.

Uploads accept PDF, plain text, CSV, JSON, XML, Markdown, common raster images and Office Open XML documents, up to 15 MB. File owners and administrators can replace a file's contents with the same format; the change is recorded with the authenticated actor while the original baseline is retained. Files are served only as authenticated downloads and never executed by the application.

## Internet deployment (Render example)

1. Push this project to a private GitHub repository. Do not commit `.env`, the database, or uploaded files.
2. In Render, create a **Blueprint** from that repository and apply `render.yaml`. The blueprint provisions a managed PostgreSQL database, a persistent private file disk, and an HTTPS web service. Render provides the `DATABASE_URL`, generates `SECRET_KEY` and `ADMIN_SETUP_TOKEN` values, disables automatic first-user administrator assignment, and enables secure cookies.
3. Before opening the public service, retrieve the generated `ADMIN_SETUP_TOKEN` in the Render service environment settings. Open the HTTPS URL, select **Create account**, and enter that token to create the first administrator. The token is no longer needed after the first account exists. Add additional accounts as needed. Use a custom domain from the service settings; Render provisions/renews its TLS certificate.
4. Back up PostgreSQL and the persistent `/var/data/files` disk independently. The Render disk is sized at 1 GB by default; adjust its size to match expected uploaded-file volume and plan limits.

The service uses one Gunicorn worker with multiple request threads so the in-process scan lock prevents duplicate scanner events. This supports concurrent users on a single service instance. If scaling to multiple instances/workers, move scheduled scanning to a single dedicated worker or distributed scheduler/lock, and use shared object storage for files.

## Security and operations

- Change `SECRET_KEY` for every deployed environment. `COOKIE_SECURE=1` is required behind HTTPS.
- Keep Flask debug mode off. Terminate TLS at the hosting provider or a correctly configured HTTPS reverse proxy.
- CSRF tokens are required for state-changing API requests; sessions are HttpOnly and SameSite=Lax. The application adds CSP, `X-Frame-Options`, `nosniff` and referrer-policy headers.
- Passwords use Werkzeug's salted scrypt hash. Database operations use SQLAlchemy parameter binding; HTML output is built with safe text nodes.
- Do not expose `DATA_DIR` through static hosting or a public file server. Use persistent private storage and backups in production.
- The scanner can detect content changes and missing files, but cannot independently prove which operating-system process made an out-of-band change.

## Routes

- `/api/auth/register`, `/api/auth/login`, `/api/auth/logout`, `/api/auth/me`
- `/api/auth/setup` (public setup-state metadata; never returns the token)
- `/api/dashboard`, `/api/files`, `/api/files/<id>` (replace/delete), `/api/files/<id>/download`, `/api/scan`
- `/api/logs`, `/api/alerts`
- `/api/users` and `/api/users/<id>` (administrator only)
