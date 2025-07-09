# Car Market Global

## Быстрый старт

### 1. Первоначальная настройка

**Linux/Mac:**
```bash
chmod +x setup-venv.sh start.sh start-production.sh
./setup-venv.sh
```

**Windows:**
```cmd
setup-venv.bat
```

### 2. Запуск в режиме разработки

**Linux/Mac:**
```bash
./start.sh
```

**Windows:**
```cmd
start.bat
```

Серверы будут доступны по адресам:
- Frontend (development): http://localhost:5173
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/docs

### 3. Запуск в production режиме

**Linux/Mac:**
```bash
./start-production.sh
```

**Windows:**
```cmd
start-production.bat
```

В production режиме все будет доступно на: http://localhost:8000

## Production запуск на домене car-market-global.ru

### 1. Настройка DNS
В настройках DNS домена указываете:
- `car-market-global.ru` → `82.202.131.148` (A-запись)
- `www.car-market-global.ru` → `82.202.131.148` (A-запись)

### 2. Запуск на сервере (IP: 82.202.131.148)
```bash
# На сервере с IP 82.202.131.148
cd car_market_global

# Запустите Docker контейнер (приложение будет на порту 80)
docker-compose up -d --build
```

### 3. Доступ
После настройки DNS (может потребоваться до 24 часов):
- `http://car-market-global.ru` - основной домен
- `http://www.car-market-global.ru` - с www
- `http://82.202.131.148` - прямой доступ по IP

### 4. Проверка
```bash
# Просмотр логов
docker-compose logs -f

# Остановка
docker-compose down
```

**Примечание:** DNS изменения могут занять от нескольких минут до 24 часов для полного распространения.

## Структура проекта

- `frontend/` - React + TypeScript + Vite фронтенд
- `backend/` - FastAPI бэкенд
- `backend/venv/` - Python виртуальное окружение (создается автоматически)

## Переменные окружения

- `backend/.env` - настройки бэкенда (ADMIN_PASSWORD)
- `frontend/.env.development` - настройки фронтенда для разработки
- `frontend/.env.production` - настройки фронтенда для production

## Ручное управление

### Активация виртуального окружения

**Linux/Mac:**
```bash
cd backend
source venv/bin/activate
```

**Windows:**
```cmd
cd backend
venv\Scripts\activate.bat
```

### Установка зависимостей

```bash
# Frontend
cd frontend
npm install

# Backend (в активированном venv)
cd backend
pip install -r requirements.txt
```