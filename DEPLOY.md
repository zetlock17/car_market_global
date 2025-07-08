# Деплой Car Market Global

## Пошаговая инструкция

### 1. Убедитесь что DNS настроен
- Домен `car-market-global.ru` должен указывать на IP `82.202.131.148`
- Проверьте: `nslookup car-market-global.ru`

### 2. Настройте пароль администратора
Отредактируйте файл `.env` в корне проекта:
```
ADMIN_PASSWORD=ваш_безопасный_пароль
```

### 3. Запустите деплой
```bash
# На Windows
deploy.bat

# На Linux/Mac
chmod +x deploy-production.sh
./deploy-production.sh
```

### 4. Проверьте работу
- Откройте в браузере: `http://car-market-global.ru`
- Должен отображаться React frontend
- API доступно по адресу: `http://car-market-global.ru/api/`

### 5. Логи и управление
```bash
# Посмотреть логи
docker-compose -f docker-compose.production.yml logs -f

# Остановить
docker-compose -f docker-compose.production.yml down

# Пересобрать
docker-compose -f docker-compose.production.yml up --build -d
```

## Архитектура

1. **Nginx** - принимает запросы на порту 80
2. **FastAPI** - обрабатывает API запросы и отдает React статику
3. **React** - собирается в production режиме и встраивается в FastAPI

## Пути:
- `/` - React frontend
- `/api/*` - FastAPI API
- `/uploads/*` - загруженные файлы
- `/docs` - Swagger документация API
