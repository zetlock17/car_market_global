"""Форвард заявок в Google Forms со стороны сервера.

У Google Forms открытый эндпоинт приёма ответа (`/formResponse`) — не требует
ни CSRF-токена, ни кук. Просто POST с полями `entry.<id>=значение` в формате
application/x-www-form-urlencoded. Работает и с сервера, и откуда угодно.

Используется только стандартная библиотека. Функция «fire-and-forget»:
ошибки логируются, но не пробрасываются, чтобы не ломать основной приём заявки.
"""

import urllib.request
import urllib.parse
import os

FORM_ID = os.getenv(
    "GOOGLE_FORM_ID",
    "1FAIpQLSdw8qDOSuRzuRfcY0vqjM7xZGXe52EAal2I__tCEhhpoo-CWA",
)
POST_URL = f"https://docs.google.com/forms/d/e/{FORM_ID}/formResponse"

# Идентификаторы полей (entry.<id>) из Google-формы.
FIELD_NAME = "entry.1094888309"
FIELD_PHONE = "entry.1407644353"
FIELD_CONTACT = "entry.1055990349"
FIELD_MODEL = "entry.704378385"
FIELD_BUDGET = "entry.1177747289"
# Отдельного поля «Источник» в форме нет — источник кладём в «Комментарий».
FIELD_SOURCE = "entry.1585997290"

CONTACT_LABELS = {
    "phone": "Телефон",
    "whatsapp": "WhatsApp",
    "telegram": "Telegram",
}

_UA = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/120.0 Safari/537.36"
)


def forward_to_google_form(name, phone, contact_method, model=None, source=None):
    """Отправляет заявку в Google Forms. Ничего не возвращает, не бросает."""
    try:
        fields = {
            FIELD_PHONE: phone,
            FIELD_CONTACT: CONTACT_LABELS.get(contact_method, contact_method),
        }
        if name:
            fields[FIELD_NAME] = name
        if model:
            fields[FIELD_MODEL] = model
        if source:
            fields[FIELD_SOURCE] = source

        body = urllib.parse.urlencode(fields).encode("utf-8")
        req = urllib.request.Request(
            POST_URL,
            data=body,
            method="POST",
            headers={
                "User-Agent": _UA,
                "Content-Type": "application/x-www-form-urlencoded",
            },
        )
        resp = urllib.request.urlopen(req, timeout=15)
        # Google на успешную отправку отвечает 200 (страница «Ответ записан»).
        if resp.status != 200:
            print(f"[google_forms] formResponse вернул статус {resp.status}")
    except Exception as e:  # noqa: BLE001 — дубль-канал не должен ломать основной поток
        print(f"[google_forms] Ошибка форварда в Google Forms: {e}")
