.PHONY: dev dev-backend dev-frontend prod prod-build prod-up prod-down prod-logs prod-restart install clean

# ── Dev ──────────────────────────────────────────────────────────────────────

dev: install
	$(MAKE) -j2 dev-backend dev-frontend

dev-backend:
	cd backend && \
	  python -m venv venv 2>/dev/null || true && \
	  . venv/bin/activate && \
	  pip install -r requirements.txt -q && \
	  python main.py

dev-frontend:
	cd frontend && npm run dev

install:
	cd frontend && npm install

# ── Prod ─────────────────────────────────────────────────────────────────────

prod: prod-build prod-up

prod-build:
	docker compose build --no-cache

prod-up:
	docker compose up -d

prod-down:
	docker compose down

prod-logs:
	docker compose logs -f

prod-restart:
	docker compose restart

# ── Util ─────────────────────────────────────────────────────────────────────

clean:
	cd frontend && rm -rf node_modules dist
	find backend -type d -name __pycache__ -exec rm -rf {} + 2>/dev/null || true
	find backend -name "*.pyc" -delete 2>/dev/null || true
