# Этап 1: Сборка фронтенда
# Здесь мы собираем статические файлы нашего фронтенд-приложения
FROM node:18-alpine AS frontend-build
WORKDIR /app/frontend
COPY frontend/package*.json ./
RUN npm install
COPY frontend/ ./
RUN npm run build

# Этап 2: Настройка бэкенда
# Здесь мы настраиваем Python-приложение
FROM python:3.11-slim
WORKDIR /app

# Сначала создаем пользователя, чтобы избежать проблем с правами
RUN addgroup --system appgroup && adduser --system --ingroup appgroup appuser

# Копируем только необходимое для установки зависимостей
COPY backend/requirements.txt ./

# Устанавливаем зависимости
# Использование --no-cache-dir уменьшает размер итогового образа
RUN pip install --no-cache-dir -r requirements.txt

# Теперь копируем все остальные файлы бэкенда и сразу назначаем правильного владельца
COPY --chown=appuser:appgroup backend/ ./

# Переключаемся на созданного пользователя для безопасности
USER appuser

# Указываем порт, который будет слушать наше приложение
EXPOSE 8000

# Команда для запуска сервера
CMD ["python", "main.py"]