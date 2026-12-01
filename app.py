import hashlib
import hmac
import os
import re
import secrets
import shutil
import threading
import time
import uuid
from datetime import datetime, timezone
from pathlib import Path

from flask import Flask, abort, jsonify, render_template, request, send_file
from dotenv import load_dotenv
from flask_login import (
    LoginManager,
    UserMixin,
    current_user,
    login_required,
    login_user,
    logout_user,
)
from flask_sqlalchemy import SQLAlchemy
from flask_wtf.csrf import CSRFError, CSRFProtect
from sqlalchemy import func
from werkzeug.security import check_password_hash, generate_password_hash


ROOT = Path(__file__).resolve().parent
load_dotenv(ROOT / ".env")
DATA_DIR = Path(os.environ.get("DATA_DIR", ROOT / "data")).resolve()
UPLOAD_DIR = DATA_DIR / "files"
DATA_DIR.mkdir(parents=True, exist_ok=True)
UPLOAD_DIR.mkdir(parents=True, exist_ok=True)

secret_key = os.environ.get("SECRET_KEY")
if not secret_key or secret_key.startswith("replace-with-"):
    if os.environ.get("COOKIE_SECURE", "0") == "1":
        raise RuntimeError("Set a unique SECRET_KEY before enabling secure deployment cookies.")
    secret_key = secrets.token_urlsafe(48)

app = Flask(__name__)
database_url = os.environ.get(
    "DATABASE_URL", f"sqlite:///{(DATA_DIR / 'integrity.db').as_posix()}"
).replace("postgres://", "postgresql://", 1)
if database_url.startswith("postgresql://"):
    database_url = database_url.replace("postgresql://", "postgresql+psycopg://", 1)
app.config.update(
    SECRET_KEY=secret_key,
    SQLALCHEMY_DATABASE_URI=database_url,
    SQLALCHEMY_TRACK_MODIFICATIONS=False,
    MAX_CONTENT_LENGTH=16 * 1024 * 1024,
    SESSION_COOKIE_HTTPONLY=True,
    SESSION_COOKIE_SAMESITE="Lax",
    SESSION_COOKIE_SECURE=os.environ.get("COOKIE_SECURE", "0") == "1",
)

db = SQLAlchemy(app)
csrf = CSRFProtect(app)
login_manager = LoginManager(app)
login_manager.login_view = "index"

ALLOWED_EXTENSIONS = {
    ".pdf", ".txt", ".csv", ".json", ".xml", ".md",
    ".png", ".jpg", ".jpeg", ".gif", ".webp",
    ".docx", ".xlsx", ".pptx",
}
MAX_FILE_BYTES = 15 * 1024 * 1024
SCAN_INTERVAL_SECONDS = 60
scan_lock = threading.Lock()
last_scan_at = 0.0
CURRENT_ACTOR = object()


def utcnow():
    return datetime.now(timezone.utc)


def hash_file(path):
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


class User(UserMixin, db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(48), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    role = db.Column(db.String(16), nullable=False, default="user")
    created_at = db.Column(db.DateTime(timezone=True), nullable=False, default=utcnow)


class StoredFile(db.Model):
    id = db.Column(db.String(36), primary_key=True)
    original_name = db.Column(db.String(255), nullable=False)
    disk_name = db.Column(db.String(36), unique=True, nullable=False)
    size = db.Column(db.Integer, nullable=False)
    extension = db.Column(db.String(16), nullable=False)
    initial_hash = db.Column(db.String(64), nullable=False)
    current_hash = db.Column(db.String(64), nullable=False)
    status = db.Column(db.String(16), nullable=False, default="SAFE")
    owner_id = db.Column(db.Integer, db.ForeignKey("user.id"), nullable=False)
    created_at = db.Column(db.DateTime(timezone=True), nullable=False, default=utcnow)


class ActivityLog(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    actor_id = db.Column(db.Integer, db.ForeignKey("user.id"), nullable=True)
    actor_name = db.Column(db.String(64), nullable=False)
    file_id = db.Column(db.String(36), nullable=True)
    file_name = db.Column(db.String(255), nullable=False, default="—")
    action = db.Column(db.String(64), nullable=False)
    change_type = db.Column(db.String(32), nullable=False)
    old_hash = db.Column(db.String(64), nullable=True)
    new_hash = db.Column(db.String(64), nullable=True)
    status = db.Column(db.String(16), nullable=False)
    created_at = db.Column(db.DateTime(timezone=True), nullable=False, default=utcnow)


def record_event(action, change_type, status, stored_file=None, old_hash=None, new_hash=None, actor=CURRENT_ACTOR):
    if actor is CURRENT_ACTOR:
        actor = current_user if current_user.is_authenticated else None
    db.session.add(
        ActivityLog(
            actor_id=actor.id if actor else None,
            actor_name=actor.username if actor else "UNKNOWN / Белгісіз",
            file_id=stored_file.id if stored_file else None,
            file_name=stored_file.original_name if stored_file else "—",
            action=action,
            change_type=change_type,
            old_hash=old_hash,
            new_hash=new_hash,
            status=status,
        )
    )


def scan_integrity(force=False):
    global last_scan_at
    now = time.monotonic()
    if not force and now - last_scan_at < SCAN_INTERVAL_SECONDS:
        return True
    if not scan_lock.acquire(blocking=False):
        return True
    try:
        with app.app_context():
            records = StoredFile.query.filter(StoredFile.status != "DELETED").all()
            changed = False
            for record in records:
                path = UPLOAD_DIR / record.disk_name
                if not path.is_file():
                    record.status = "DELETED"
                    record_event(
                        "FILE DELETED", "EXTERNAL DELETION", "WARNING",
                        record, record.current_hash, None, actor=None
                    )
                    changed = True
                    continue
                new_hash = hash_file(path)
                if new_hash != record.current_hash:
                    old_hash = record.current_hash
                    record.current_hash = new_hash
                    record.status = "SAFE" if new_hash == record.initial_hash else "MODIFIED"
                    record_event(
                        "FILE MODIFIED", "CONTENT INTEGRITY", "WARNING" if record.status == "MODIFIED" else "SAFE",
                        record, old_hash, new_hash, actor=None
                    )
                    changed = True
            if changed:
                db.session.commit()
            last_scan_at = time.monotonic()
            return True
    except Exception:
        db.session.rollback()
        app.logger.exception("Integrity scan failed")
        return False
    finally:
        scan_lock.release()


def integrity_scheduler():
    while True:
        time.sleep(SCAN_INTERVAL_SECONDS)
        scan_integrity(force=True)


@login_manager.user_loader
def load_user(user_id):
    return db.session.get(User, int(user_id))


@login_manager.unauthorized_handler
def unauthorized():
    if request.path.startswith("/api/"):
        return api_error("Authentication required", 401)
    return index()


@app.before_request
def periodically_scan():
    if request.path.startswith("/api/") and request.path not in ("/api/auth/login", "/api/auth/register"):
        if not scan_integrity():
            return api_error("Integrity scan failed; check the server logs.", 500)


@app.after_request
def security_headers(response):
    response.headers["X-Content-Type-Options"] = "nosniff"
    response.headers["X-Frame-Options"] = "DENY"
    response.headers["Referrer-Policy"] = "strict-origin-when-cross-origin"
    response.headers["Permissions-Policy"] = "camera=(), microphone=(), geolocation=()"
    response.headers["Content-Security-Policy"] = (
        "default-src 'self'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
        "font-src 'self' https://fonts.gstatic.com; img-src 'self' data:; "
        "script-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'"
    )
    return response


def api_error(message, status=400):
    return jsonify({"error": message}), status


def admin_required():
    if not current_user.is_authenticated:
        return api_error("Authentication required", 401)
    if current_user.role != "admin":
        record_event("UNAUTHORIZED ADMIN ACCESS", "ACCESS DENIED", "WARNING")
        db.session.commit()
        return api_error("Administrator permission required", 403)
    return None


def file_payload(item):
    owner = db.session.get(User, item.owner_id)
    return {
        "id": item.id,
        "name": item.original_name,
        "size": item.size,
        "format": item.extension.lstrip(".").upper(),
        "status": item.status,
        "owner": owner.username if owner else "UNKNOWN / Белгісіз",
        "owner_id": item.owner_id,
        "uploaded_at": item.created_at.isoformat(),
        "sha256": item.current_hash,
        "initial_sha256": item.initial_hash,
    }


def log_payload(item):
    return {
        "id": item.id,
        "actor": item.actor_name,
        "actor_id": item.actor_id,
        "file_id": item.file_id,
        "file": item.file_name,
        "action": item.action,
        "change_type": item.change_type,
        "old_hash": item.old_hash,
        "new_hash": item.new_hash,
        "status": item.status,
        "created_at": item.created_at.isoformat(),
    }


@app.get("/")
def index():
    return render_template("index.html")


@app.get("/api/auth/me")
def auth_me():
    if not current_user.is_authenticated:
        return jsonify({"authenticated": False})
    return jsonify({
        "authenticated": True,
        "user": {"id": current_user.id, "username": current_user.username, "role": current_user.role},
    })


@app.get("/api/auth/setup")
def auth_setup():
    first_account = User.query.count() == 0
    configured_token = bool(os.environ.get("ADMIN_SETUP_TOKEN"))
    return jsonify({
        "admin_setup_required": first_account and configured_token,
        "first_user_admin": first_account and not configured_token and os.environ.get("ALLOW_FIRST_USER_ADMIN", "1") == "1",
    })


@app.post("/api/auth/register")
def register():
    data = request.get_json(silent=True) or {}
    username = str(data.get("username", "")).strip()
    password = str(data.get("password", ""))
    if not re.fullmatch(r"[A-Za-z0-9_.-]{3,48}", username):
        return api_error("Username must be 3–48 characters: letters, digits, dot, dash or underscore.")
    if len(password) < 10 or len(password) > 128:
        return api_error("Password must be between 10 and 128 characters.")
    if User.query.filter(func.lower(User.username) == username.lower()).first():
        return api_error("That username is already registered.", 409)
    try:
        role = "user"
        if User.query.count() == 0:
            setup_token = os.environ.get("ADMIN_SETUP_TOKEN")
            if setup_token:
                supplied_token = str(data.get("setup_token", ""))
                if not hmac.compare_digest(supplied_token, setup_token):
                    return api_error("A valid administrator setup token is required.", 403)
                role = "admin"
            elif os.environ.get("ALLOW_FIRST_USER_ADMIN", "1") == "1":
                role = "admin"
        user = User(username=username, password_hash=generate_password_hash(password), role=role)
        db.session.add(user)
        db.session.flush()
        record_event("ACCOUNT CREATED", "AUTHENTICATION", "SAFE", actor=user)
        db.session.commit()
        login_user(user)
        return jsonify({"authenticated": True, "user": {"id": user.id, "username": user.username, "role": user.role}})
    except Exception:
        db.session.rollback()
        app.logger.exception("Account registration failed")
        return api_error("Could not create account.", 500)


@app.post("/api/auth/login")
def login():
    data = request.get_json(silent=True) or {}
    username = str(data.get("username", "")).strip()
    user = User.query.filter(func.lower(User.username) == username.lower()).first()
    if not user or not check_password_hash(user.password_hash, str(data.get("password", ""))):
        record_event("FAILED LOGIN", "AUTHENTICATION", "WARNING", actor=None)
        db.session.commit()
        return api_error("Invalid username or password.", 401)
    login_user(user)
    record_event("USER LOGIN", "AUTHENTICATION", "SAFE", actor=user)
    db.session.commit()
    return jsonify({"authenticated": True, "user": {"id": user.id, "username": user.username, "role": user.role}})


@app.post("/api/auth/logout")
@login_required
def logout():
    record_event("USER LOGOUT", "AUTHENTICATION", "SAFE")
    db.session.commit()
    logout_user()
    return jsonify({"ok": True})


@app.get("/api/dashboard")
@login_required
def dashboard():
    files = StoredFile.query.all()
    counts = {status: sum(1 for item in files if item.status == status) for status in ("SAFE", "MODIFIED", "DELETED")}
    recent = ActivityLog.query.order_by(ActivityLog.created_at.desc()).limit(8).all()
    return jsonify({
        "stats": {
            "total_files": len(files),
            "safe_files": counts["SAFE"],
            "modified_files": counts["MODIFIED"],
            "deleted_files": counts["DELETED"],
            "security_alerts": ActivityLog.query.filter(ActivityLog.status == "WARNING").count(),
            "total_users": User.query.count(),
        },
        "recent": [log_payload(item) for item in recent],
        "distribution": counts,
    })


@app.get("/api/files")
@login_required
def list_files():
    query = request.args.get("q", "").strip().lower()
    items = StoredFile.query.order_by(StoredFile.created_at.desc()).all()
    if query:
        items = [item for item in items if query in item.original_name.lower()]
    return jsonify([file_payload(item) for item in items])


@app.post("/api/files")
@login_required
def upload_file():
    uploaded = request.files.get("file")
    if not uploaded or not uploaded.filename:
        return api_error("Choose a file to upload.")
    original_name = Path(uploaded.filename.replace("\\", "/")).name
    original_name = re.sub(r"[\x00-\x1f\x7f]", "", original_name).strip(" .")
    original_name = original_name[:255]
    extension = Path(original_name).suffix.lower()
    if not original_name or extension not in ALLOWED_EXTENSIONS:
        return api_error("This file type is not allowed.")
    file_id = str(uuid.uuid4())
    target = UPLOAD_DIR / file_id
    try:
        uploaded.save(target)
        size = target.stat().st_size
        if size == 0 or size > MAX_FILE_BYTES:
            target.unlink(missing_ok=True)
            return api_error("File must be between 1 byte and 15 MB.")
        digest = hash_file(target)
        item = StoredFile(
            id=file_id,
            original_name=original_name[:255],
            disk_name=file_id,
            size=size,
            extension=extension,
            initial_hash=digest,
            current_hash=digest,
            status="SAFE",
            owner_id=current_user.id,
        )
        db.session.add(item)
        record_event("FILE UPLOADED", "UPLOAD", "SAFE", item, None, digest)
        db.session.commit()
        return jsonify(file_payload(item)), 201
    except Exception:
        db.session.rollback()
        target.unlink(missing_ok=True)
        app.logger.exception("File upload failed")
        return api_error("File upload failed.", 500)


@app.put("/api/files/<file_id>")
@login_required
def replace_file(file_id):
    item = db.session.get(StoredFile, file_id)
    if not item:
        return api_error("File not found.", 404)
    if current_user.role != "admin" and item.owner_id != current_user.id:
        record_event("UNAUTHORIZED FILE REPLACEMENT", "ACCESS DENIED", "WARNING", item)
        db.session.commit()
        return api_error("You can only replace files you uploaded.", 403)
    if item.status == "DELETED":
        return api_error("A deleted file cannot be replaced.", 409)
    uploaded = request.files.get("file")
    if not uploaded or not uploaded.filename:
        return api_error("Choose a replacement file.")
    replacement_name = Path(uploaded.filename.replace("\\", "/")).name
    extension = Path(replacement_name).suffix.lower()
    if extension != item.extension or extension not in ALLOWED_EXTENSIONS:
        return api_error("Replacement file must use the same allowed format.")

    target = UPLOAD_DIR / item.disk_name
    temp_path = UPLOAD_DIR / f"{uuid.uuid4()}.upload"
    backup_path = UPLOAD_DIR / f"{uuid.uuid4()}.backup"
    replaced = False
    scan_lock.acquire()
    try:
        if not target.is_file():
            return api_error("File is no longer available.", 404)
        uploaded.save(temp_path)
        size = temp_path.stat().st_size
        if size == 0 or size > MAX_FILE_BYTES:
            return api_error("File must be between 1 byte and 15 MB.")
        new_hash = hash_file(temp_path)
        old_hash = item.current_hash
        shutil.copyfile(target, backup_path)
        os.replace(temp_path, target)
        replaced = True
        item.current_hash = new_hash
        item.size = size
        item.status = "SAFE" if new_hash == item.initial_hash else "MODIFIED"
        record_event(
            "FILE MODIFIED" if new_hash != old_hash else "FILE REPLACED",
            "USER REPLACEMENT",
            "SAFE" if item.status == "SAFE" else "WARNING",
            item,
            old_hash,
            new_hash,
        )
        db.session.commit()
        backup_path.unlink(missing_ok=True)
        return jsonify(file_payload(item))
    except Exception:
        db.session.rollback()
        if replaced and backup_path.exists():
            os.replace(backup_path, target)
        app.logger.exception("File replacement failed")
        return api_error("File replacement failed.", 500)
    finally:
        temp_path.unlink(missing_ok=True)
        backup_path.unlink(missing_ok=True)
        scan_lock.release()


@app.get("/api/files/<file_id>/download")
@login_required
def download_file(file_id):
    item = db.session.get(StoredFile, file_id)
    if not item or item.status == "DELETED":
        abort(404)
    path = UPLOAD_DIR / item.disk_name
    if not path.is_file():
        scan_integrity(force=True)
        abort(404)
    record_event("FILE DOWNLOADED", "ACCESS", "SAFE", item)
    db.session.commit()
    return send_file(path, as_attachment=True, download_name=item.original_name)


@app.delete("/api/files/<file_id>")
@login_required
def delete_file(file_id):
    item = db.session.get(StoredFile, file_id)
    if not item:
        return api_error("File not found.", 404)
    if current_user.role != "admin" and item.owner_id != current_user.id:
        record_event("UNAUTHORIZED FILE DELETE", "ACCESS DENIED", "WARNING", item)
        db.session.commit()
        return api_error("You can only delete files you uploaded.", 403)
    if item.status == "DELETED":
        return jsonify({"ok": True})
    old_hash = item.current_hash
    (UPLOAD_DIR / item.disk_name).unlink(missing_ok=True)
    item.status = "DELETED"
    record_event("FILE DELETED", "USER DELETION", "WARNING", item, old_hash, None)
    db.session.commit()
    return jsonify({"ok": True})


@app.post("/api/scan")
@login_required
def manual_scan():
    if not scan_integrity(force=True):
        return api_error("Integrity scan failed; check the server logs.", 500)
    record_event("INTEGRITY SCAN", "MANUAL SCAN", "SAFE")
    db.session.commit()
    return jsonify({"ok": True, "scanned_at": utcnow().isoformat()})


@app.get("/api/logs")
@login_required
def list_logs():
    query = ActivityLog.query.order_by(ActivityLog.created_at.desc())
    file_filter = request.args.get("q", "").strip().lower()
    status_filter = request.args.get("status", "").upper()
    if file_filter:
        query = query.filter(func.lower(ActivityLog.file_name).contains(file_filter))
    if status_filter in ("SAFE", "WARNING"):
        query = query.filter(ActivityLog.status == status_filter)
    return jsonify([log_payload(item) for item in query.limit(200).all()])


@app.get("/api/alerts")
@login_required
def alerts():
    return jsonify([log_payload(item) for item in ActivityLog.query
                    .filter(ActivityLog.status == "WARNING")
                    .order_by(ActivityLog.created_at.desc()).limit(100).all()])


@app.get("/api/users")
@login_required
def users():
    denied = admin_required()
    if denied:
        return denied
    return jsonify([{
        "id": user.id, "username": user.username, "role": user.role,
        "created_at": user.created_at.isoformat(),
    } for user in User.query.order_by(User.id.asc()).all()])


@app.patch("/api/users/<int:user_id>")
@login_required
def update_user(user_id):
    denied = admin_required()
    if denied:
        return denied
    user = db.session.get(User, user_id)
    if not user:
        return api_error("User not found.", 404)
    data = request.get_json(silent=True) or {}
    role = data.get("role")
    if role not in ("admin", "user"):
        return api_error("Role must be admin or user.")
    if user.id == current_user.id and role != "admin":
        return api_error("You cannot remove your own administrator role.")
    user.role = role
    record_event("USER ROLE UPDATED", "ADMIN ACTION", "SAFE", actor=current_user)
    db.session.commit()
    return jsonify({"ok": True})


@app.errorhandler(413)
def request_too_large(_error):
    return api_error("Upload exceeds the 15 MB limit.", 413)


@app.errorhandler(CSRFError)
def handle_csrf_error(_error):
    if request.path.startswith("/api/"):
        return api_error("Request verification failed. Refresh the page and try again.", 400)
    return "Request verification failed. Refresh the page and try again.", 400


with app.app_context():
    db.create_all()

threading.Thread(target=integrity_scheduler, name="fim-integrity-scheduler", daemon=True).start()


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", "5000")), debug=False)
