import html
import json
import os
import time
import urllib.error
import urllib.request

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


def send_telegram(
    bot_token: str,
    chat_id: str,
    text_html: str,
    relay_url: str = "",
) -> bool:
    if relay_url:
        url = relay_url.strip()
        payload = json.dumps(
            {
                "token": bot_token,
                "chat_id": chat_id,
                "text": text_html,
            }
        ).encode("utf-8")
    else:
        url = f"https://api.telegram.org/bot{bot_token}/sendMessage"
        payload = json.dumps(
            {
                "chat_id": chat_id,
                "text": text_html,
                "parse_mode": "HTML",
                "disable_web_page_preview": True,
            }
        ).encode("utf-8")

    req = urllib.request.Request(
        url,
        data=payload,
        headers={"Content-Type": "application/json; charset=utf-8"},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=12) as resp:
            if not (200 <= resp.status < 300):
                return False
            raw = resp.read().decode("utf-8", errors="ignore")
            try:
                parsed = json.loads(raw)
                return bool(parsed.get("ok", True))
            except ValueError:
                return True
    except (urllib.error.URLError, TimeoutError):
        return False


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
        import base64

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

    lines = [
        "<b>Новая заявка с bypetrov.com</b>",
        "",
        f"<b>Имя:</b> {html.escape(name)}",
        f"<b>Контакт:</b> {html.escape(contact)}",
        f"<b>Услуга / тариф:</b> {html.escape(service)}",
    ]
    if task:
        lines.append(f"<b>Задача:</b> {html.escape(task)}")
    lines.append(f"<b>Источник:</b> {html.escape(source)}")
    if page:
        lines.append(f"<b>Страница:</b> {html.escape(page)}")

    bot_token = os.environ.get("TG_BOT_TOKEN", "").strip()
    chat_id = os.environ.get("TG_CHAT_ID", "").strip()
    relay_url = os.environ.get("TG_RELAY_URL", "").strip()

    if not bot_token or not chat_id:
        return make_response(
            500, {"ok": False, "error": "Server not configured"}, origin
        )

    ok = send_telegram(bot_token, chat_id, "\n".join(lines), relay_url)
    if not ok:
        return make_response(
            502, {"ok": False, "error": "Telegram delivery failed"}, origin
        )

    return make_response(200, {"ok": True}, origin)
