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