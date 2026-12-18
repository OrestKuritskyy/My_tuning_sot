# Інструкція розгортання

## Вимоги

- macOS або інша сумісна операційна система.
- Node.js та npm.
- Сучасний браузер.
- Доступ до backend API для бізнес-операцій.

Перевірене середовище: macOS, Node.js 24.21.0,
npm 11.19.0, Next.js 16.5.2.

## Перевірка архіву

shasum -a 256 -c Tuning-shop-frontend-2.1.0-candidate.sha256

## Розпакування

unzip Tuning-shop-frontend-2.1.0-candidate.zip

## Запуск

cd Tuning-shop-frontend-2.1.0-candidate/frontend

npx --yes serve . -l 3011

Адреса: http://localhost:3011

Порт 3010, зазначений у README архіву, є альтернативним.
Фактична успішна перевірка виконана на порту 3011.

## Перевірка

curl -I http://localhost:3011/login/

Очікуваний статус: HTTP 200.

## Конфігурація API

Frontend використовує відносні адреси /api/
та same-origin credentials.

Для повноцінної роботи необхідно налаштувати
reverse proxy до backend API.

У межах цієї роботи reverse proxy, backend
та підключення до бази даних не перевірялися.

## UML

![Deployment Diagram](diagrams/deployment.png)

## Результати

[HTTP-перевірка](evidence/deployment-results.txt)
