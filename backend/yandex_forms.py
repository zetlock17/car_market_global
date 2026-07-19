"""Форвард заявок в Яндекс.Форму со стороны сервера.

Почему на сервере, а не на фронте: эндпоинт приёма ответа
(`/u/gateway/root/form/postSurvey`) требует CSRF-токен и куки сессии,
которые выдаются только на домене forms.yandex.ru. С чужого домена в
браузере это заблокировано CORS/изоляцией кук. Сервер же спокойно делает
GET формы (получает анонимную сессию + CSRF-TOKEN) и затем POST ответа.

Используется только стандартная библиотека — новых зависимостей не нужно.
Функция «fire-and-forget»: любые ошибки логируются, но не пробрасываются,
чтобы не ломать основной приём заявки.
"""

import json
import urllib.request
import urllib.parse
import http.cookiejar
import os

FORM_ID = os.getenv("YANDEX_FORM_ID", "6a5c7080068ff09f89fe2ea8")
FORM_URL = f"https://forms.yandex.ru/u/{FORM_ID}/"
POST_URL = "https://forms.yandex.ru/u/gateway/root/form/postSurvey"

# Идентификаторы вопросов из конструктора Яндекс.Формы.
FIELD_NAME = "answer_short_text_9008983697769900"
FIELD_PHONE = "answer_short_text_900898369788374"
FIELD_CONTACT = "answer_short_text_9008983698364076"
FIELD_MODEL = "answer_short_text_9008983697969412"
# Отдельного поля «Источник» в форме нет — кладём источник в «Комментарий».
FIELD_SOURCE = "answer_short_text_9008983697996340"

CONTACT_LABELS = {
    "phone": "Телефон",
    "whatsapp": "WhatsApp",
    "telegram": "Telegram",
}

_UA = (
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 "
    "(KHTML, like Gecko) Chrome/120.0 Safari/537.36"
)


def forward_to_yandex_form(name, phone, contact_method, model=None, source=None):
    """Отправляет заявку в Яндекс.Форму. Ничего не возвращает, не бросает."""
    try:
        cj = http.cookiejar.CookieJar()
        opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(cj))

        # 1) GET формы — получаем анонимную сессию и куку CSRF-TOKEN.
        get_req = urllib.request.Request(
            FORM_URL, headers={"User-Agent": _UA, "Accept-Language": "ru"}
        )
        opener.open(get_req, timeout=15).read()

        cookies = {c.name: c.value for c in cj}
        csrf = urllib.parse.unquote(cookies.get("CSRF-TOKEN", ""))
        if not csrf:
            print("[yandex_forms] Не удалось получить CSRF-TOKEN — пропускаю форвард")
            return

        # 2) POST ответа.
        values = {
            FIELD_PHONE: phone,
            FIELD_CONTACT: CONTACT_LABELS.get(contact_method, contact_method),
        }
        if name:
            values[FIELD_NAME] = name
        if model:
            values[FIELD_MODEL] = model
        if source:
            values[FIELD_SOURCE] = source

        payload = {"surveyId": FORM_ID, "dryRun": False, "parent": "", "values": values}
        body = json.dumps(payload).encode("utf-8")

        post_req = urllib.request.Request(
            POST_URL,
            data=body,
            method="POST",
            headers={
                "User-Agent": _UA,
                "Accept": "application/json, text/plain, */*",
                "Accept-Language": "ru",
                "Content-Type": "application/json",
                "Origin": "https://forms.yandex.ru",
                "Referer": FORM_URL,
                "x-csrf-token": csrf,
            },
        )
        resp = opener.open(post_req, timeout=15)
        if resp.status != 200:
            print(f"[yandex_forms] postSurvey вернул статус {resp.status}")
    except Exception as e:  # noqa: BLE001 — дубль-канал не должен ломать основной поток
        print(f"[yandex_forms] Ошибка форварда в Яндекс.Форму: {e}")
