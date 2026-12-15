import base64
import json
import os
import smtplib
import ssl
import time
from email.message import EmailMessage

ALLOWED_ORIGINS = {
    "https://bypetrov.com",
    "https://www.bypetrov.com",
}


def cors_headers(origin: str) -> dict[str, str]:
    allow_origin = origin if origin in ALLOWED_ORIGINS else "https://bypetrov.com"
    return {
        "Access-Control-Allow-Origin": allow_origin,
        "Access-Control-Allow-Methods": "POST, OPTIONS, GET",
        "Access-Control-Allow-Headers": "Content-Type, Accept",
        "Access-Control-Max-Age": "86400",
        "Vary": "Origin",
    }


def make_response(status: int, body: dict | str, origin: str) -> dict:
    headers = {
        "Content-Type": "application/json; charset=utf-8",
        **cors_headers(origin),
    }
    if status == 204:
        return {"statusCode": 204, "headers": cors_headers(origin), "body": ""}
    encoded = (
        json.dumps(body, ensure_ascii=False) if isinstance(body, dict) else body
    )
    return {
        "statusCode": status,
        "headers": headers,
        "body": encoded,
    }


def get_header(headers: dict, name: str) -> str:
    target = name.lower()
    for k, v in (headers or {}).items():
        if k.lower() == target:
            return str(v)
    return ""


def send_gmail(
    gmail_user: str,
    app_password: str,
    to_email: str,
    subject: str,
    body_text: str,
) -> tuple[bool, str]:
    msg = EmailMessage()
    msg["From"] = f"bypetrov.com <{gmail_user}>"
    msg["To"] = to_email
    msg["Subject"] = subject
    msg.set_content(body_text)

    ctx = ssl.create_default_context()
    try:
        with smtplib.SMTP_SSL("smtp.gmail.com", 465, timeout=10, context=ctx) as srv:
            srv.login(gmail_user, app_password)
            srv.send_message(msg)
        return True, ""
    except Exception as exc:  # noqa: BLE001
        return False, str(exc)


def handler(event, context):
    method = (event.get("httpMethod") or "GET").upper()
    headers = event.get("headers") or {}
    origin = get_header(headers, "Origin")

    if method == "OPTIONS":
        return make_response(204, "", origin)

    if method == "GET":
        return make_response(200, {"ok": True, "service": "bypetrov-yc-lead"}, origin)

    if method != "POST":
        return make_response(405, {"ok": False, "error": "Method not allowed"}, origin)

    if origin and origin not in ALLOWED_ORIGINS:
        return make_response(403, {"ok": False, "error": "Forbidden origin"}, origin)

    raw_body = event.get("body") or ""
    if event.get("isBase64Encoded"):
        raw_body = base64.b64decode(raw_body).decode("utf-8", errors="replace")

    try:
        data = json.loads(raw_body)
    except (ValueError, TypeError):
        return make_response(400, {"ok": False, "error": "Invalid JSON"}, origin)

    # Silent anti-spam: honeypot + time-trap (< 1.5s)
    honeypot = str(data.get("website") or "").strip()
    started_at = int(data.get("startedAt") or 0)
    now_ms = int(time.time() * 1000)
    if honeypot or (started_at > 0 and now_ms - started_at < 1500):
        return make_response(200, {"ok": True}, origin)

    name = str(data.get("name") or "").strip()[:120]
    contact = str(data.get("contact") or "").strip()[:160]
    service = str(
        data.get("service") or data.get("tariff") or "Не указано"
    ).strip()[:160]
    task = str(data.get("task") or data.get("details") or "").strip()[:1500]
    source = str(data.get("source") or "site").strip()[:80]
    page = str(data.get("page") or "").strip()[:300]

    if len(name) < 2 or len(contact) < 4:
        return make_response(
            400, {"ok": False, "error": "Missing required fields"}, origin
        )

    gmail_user = os.environ.get("GMAIL_USER", "vladislavpetroov723@gmail.com").strip()
    app_password = os.environ.get("GMAIL_APP_PASSWORD", "").replace(" ", "").strip()
    to_email = os.environ.get("TO_EMAIL", gmail_user).strip()

    if not gmail_user or not app_password:
        return make_response(
            500, {"ok": False, "error": "SMTP not configured"}, origin
        )

    lines = [
        "Новая заявка с сайта bypetrov.com",
        "",
        f"Имя: {name}",
        f"Контакт: {contact}",
        f"Услуга / тариф: {service}",
    ]
    if task:
        lines.append(f"Задача: {task}")
    lines.append(f"Источник: {source}")
    if page:
        lines.append(f"Страница: {page}")

    subject = f"Новая заявка с bypetrov.com: {service} ({name})"
    ok, err = send_gmail(gmail_user, app_password, to_email, subject, "\n".join(lines))
    if not ok:
        return make_response(
            502, {"ok": False, "error": f"SMTP failed: {err}"}, origin
        )

    return make_response(200, {"ok": True}, origin)
