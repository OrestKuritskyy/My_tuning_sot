# Лабораторна робота №10

## Фінальний випуск і порівняння процесів

**Проєкт:** Tuning-shop  
**Виконав:** Курицький Орест  
**Група:** ТР-41  
**Дата:** 18.12.2026  
**Компонент:** Frontend  
**Гілка:** lab-10-release

---

## 1. Мета роботи

Опанувати процес підготовки програмного продукту
до випуску, формування пакета, перевірки його
цілісності, розгортання та повернення до попередньої
версії. Порівняти процеси Waterfall, Scrum і Kanban.

## 2. Постановка завдання

У межах frontend-частини необхідно:

1. Перевірити готовність кандидата до випуску.
2. Виконати модульне тестування та збирання.
3. Підготувати пакет випуску.
4. Обчислити контрольну суму SHA-256.
5. Розгорнути пакет в окремому каталозі.
6. Перевірити доступність сторінок.
7. Побудувати UML-діаграму розгортання.
8. Перевірити відкат до попередньої версії.
9. Порівняти процеси розроблення.
10. Підготувати документацію випуску.

## 3. Використані технології

| Технологія | Призначення |
|---|---|
| Next.js 16.5.2 | Frontend |
| React 19.2.8 | Інтерфейс користувача |
| TypeScript | Типізація програмного коду |
| Node.js 24.21.0 | Середовище виконання |
| npm 11.19.0 | Керування залежностями |
| Vitest 5.1.2 | Модульне тестування |
| PlantUML | UML-діаграма |
| Graphviz | Генерація діаграми |
| serve | Статичний HTTP-сервер |
| curl | HTTP-перевірки |
| ZIP | Формування пакета |
| SHA-256 | Перевірка цілісності |
| Git та GitHub | Контроль версій |
| macOS | Середовище розгортання |

## 4. Підготовка репозиторію

Робота виконувалася на основі результатів
лабораторної роботи №9.

Початковий коміт:

f6b5f54e04e36787bb5c606c2452542444862cbc

Коміт відповідає об'єднанню Pull Request №7.

Створено окрему гілку:

```bash
git fetch origin --tags
git switch -c lab-10-release origin/main
```

Backend і база даних не змінювалися.

## 5. Перевірка готовності кандидата

Використано результати лабораторної роботи №9.

| Показник | Результат |
|---|---|
| SonarQube Quality Gate | Passed |
| Reliability Rating | A |
| Reliability Issues | 0 |
| Security Issues | 0 |
| Maintainability Issues | 0 |
| SonarQube Coverage | 13.4% |
| Duplications | 0.0% |
| JMeter Requests | 200 |
| JMeter Errors | 0% |
| JMeter p95 | 1 ms |

Низьке загальне покриття коду залишається ризиком.

Результати SonarQube та JMeter отримано в ЛР №9,
а не шляхом повторного запуску в ЛР №10.

## 6. Модульне тестування та збирання

Виконано команди:

```bash
cd frontend
npm ci
npm test
npm run build
```

Результати тестування:

```text
Test Files  2 passed (2)
Tests       9 passed (9)
Duration    506ms
```

| Файл | Кількість тестів | Результат |
|---|---:|---|
| format.test.ts | 3 | Passed |
| StatusActions.test.tsx | 6 | Passed |
| Загалом | 9 | Passed |

Результати збирання:

| Показник | Результат |
|---|---|
| Compilation | Successful |
| Compilation time | 166 ms |
| TypeScript | Successful |
| TypeScript time | 493 ms |
| Static pages generated | 14/14 |
| Output directory | out/ |
| Output size | 1.1 MB |

## 7. Конфігурація frontend

У проєкті використовується статичний експорт Next.js.

Фрагмент next.config.ts:

```typescript
return {
  output: "export",
  trailingSlash: true
};
```

Ця конфігурація дозволяє сформувати готові
HTML, CSS та JavaScript-файли.

Для запуску статичних сторінок не потрібно
повторно компілювати вихідний код.

Фрагмент lib/api.ts:

```typescript
response = await fetch(url, {
  method,
  credentials: "same-origin",
  headers: body === undefined
    ? undefined
    : { "Content-Type": "application/json" },
  body: body === undefined
    ? undefined
    : JSON.stringify(body),
});
```

Frontend використовує відносні адреси API.

Для повноцінної роботи необхідний same-origin
reverse proxy до backend.

Статичний сервер serve не забезпечує цей проксі.

## 8. Формування пакета випуску

Цільова версія: 2.1.0.

Статус: frontend release candidate.

Виконано команди:

```bash
mkdir -p release/Tuning-shop-frontend-2.1.0-candidate/frontend

cp -R frontend/out/. \
release/Tuning-shop-frontend-2.1.0-candidate/frontend/
```

До пакета додано VERSION.txt та README.md.

Структура пакета:

```text
Tuning-shop-frontend-2.1.0-candidate/
├── frontend/
│   ├── index.html
│   ├── _next/
│   ├── login/
│   ├── orders/
│   ├── clients/
│   ├── cars/
│   ├── master/
│   └── track/
├── README.md
└── VERSION.txt
```

Архів створено командою:

```bash
cd release

zip -qr Tuning-shop-frontend-2.1.0-candidate.zip \
Tuning-shop-frontend-2.1.0-candidate
```

Розмір архіву: приблизно 325 KB.

Дата підготовки: 18.12.2026, 11:02:01 +0200.

## 9. Перевірка цілісності пакета

Контрольну суму обчислено за алгоритмом SHA-256.

```bash
shasum -a 256 Tuning-shop-frontend-2.1.0-candidate.zip \
> Tuning-shop-frontend-2.1.0-candidate.sha256
```

Отримане значення:

```text
e9587c2bc13c5d74d42d3ce5567c7ddc23d614b1987891c670909b2f63b6b182
```

Перевірка:

```bash
shasum -a 256 -c Tuning-shop-frontend-2.1.0-candidate.sha256
```

Результат:

```text
Tuning-shop-frontend-2.1.0-candidate.zip: OK
```

Контрольна сума підтверджує відповідність
архіву зафіксованому значенню.

Вона не є підтвердженням авторства пакета.

## 10. Розгортання frontend

Для перевірки створено окремий каталог.

```bash
mkdir -p release/deployment-test

unzip -q release/Tuning-shop-frontend-2.1.0-candidate.zip \
-d release/deployment-test
```

Запуск розпакованого пакета:

```bash
cd release/deployment-test/Tuning-shop-frontend-2.1.0-candidate/frontend

npx --yes serve . -l 3011
```

Адреса перевіреного розгортання:

http://localhost:3011

Під час першої спроби на порту 3010 сервер
обслуговував неправильний каталог.
Десять маршрутів повертали HTTP 404.

Проблему усунено запуском сервера безпосередньо
з каталогу розпакованих статичних файлів
на порту 3011.

Початковий README архіву містить порт 3010.
Фактичний перевірений порт наведено в deployment.md.

## 11. Перевірка доступності сторінок

Для перевірки використано curl:

```bash
for route in / /login/ /orders/ /orders/new/ /orders/view/ /orders/completed/ /clients/ /clients/view/ /cars/view/ /master/ /track/; do
    printf "%-22s " "$route"
    /usr/bin/curl -s -o /dev/null -w "%{http_code}\n" \
    "http://localhost:3011$route"
done
```

Змінна route використовується замість path,
оскільки path у Zsh пов'язана із системною PATH.

Результати успішного розгортання:

| Маршрут | HTTP status |
|---|---:|
| / | 200 |
| /login/ | 200 |
| /orders/ | 200 |
| /orders/new/ | 200 |
| /orders/view/ | 200 |
| /orders/completed/ | 200 |
| /clients/ | 200 |
| /clients/view/ | 200 |
| /cars/view/ | 200 |
| /master/ | 200 |
| /track/ | 200 |

Усі 11 маршрутів доступні.

HTTP-перевірка підтверджує доступність
статичних сторінок, але не виконання
бізнес-операцій або авторизації.

[Результати перевірки](../release/evidence/deployment-results.txt)

## 12. UML-діаграма розгортання

![UML Deployment Diagram](../release/diagrams/deployment.png)

Діаграма показує розміщення програмних
артефактів та середовищ виконання.

| Елемент | Призначення |
|---|---|
| MacBook Pro | Фізичний пристрій |
| macOS | Операційна система |
| Web Browser | Клієнтське середовище |
| Node.js / serve | Статичний сервер |
| Frontend package | HTML, CSS, JavaScript |
| ASP.NET Core | Backend, не перевірявся |
| Application Database | БД, не перевірялася |

Суцільна лінія позначає перевірене HTTP-з'єднання.
Пунктирні лінії позначають неперевірені зв'язки.

Діаграму створено за допомогою PlantUML:

```bash
plantuml -tpng docs/release/diagrams/deployment.puml
```

[Вихідний файл діаграми](../release/diagrams/deployment.puml)

## 13. Перевірка відкату

Поточна версія: f6b5f54.

Попередня версія: ea672f2 — результат ЛР №8.

Попередній frontend отримано з Git без
перемикання поточної гілки:

```bash
mkdir -p release/rollback-build

git archive ea672f2 frontend | \
tar -x -C release/rollback-build
```

Підготовка попередньої версії:

```bash
cd release/rollback-build/frontend

npm ci
npm test
npm run build
```

Попередню версію запущено на порту 3012:

```bash
npx --yes serve out -l 3012
```

Після перевірки зупинено поточну версію
на порту 3011 та запущено попередню:

```bash
npx --yes serve out -l 3011
```

Після успішної перевірки відновлено актуальний
пакет із каталогу deployment-test.

### Результати

| Етап | Коміт | Порт | HTTP 200 |
|---|---|---:|---|
| Deployment | f6b5f54 | 3011 | 11/11 |
| Previous version | ea672f2 | 3012 | 11/11 |
| Rollback | ea672f2 | 3011 | 11/11 |
| Restore | f6b5f54 | 3011 | 11/11 |
| Загалом | | | 44/44 |

У чотирьох успішних перевірках усі
44 HTTP-запити повернули статус 200.

Початкова невдала спроба на порту 3010
не включена до цих 44 запитів.

Відкат статичного frontend виконано успішно.

Сумісність попереднього backend із базою
даних не перевірялася.

Підтвердження:

- [Previous version](../release/evidence/rollback-results.txt)
- [Rollback](../release/evidence/rollback-switch-results.txt)
- [Restore](../release/evidence/restore-results.txt)

## 14. Порівняння процесів розроблення

| Процес | Лабораторні | Приклад | Організація | Особливості |
|---|---|---|---|---|
| Waterfall | 1–4 | Вимоги та проєктування | Послідовні етапи | Структурованість |
| Scrum | 5–7 | UC-04, зміна статусу замовлення | Спринти | Ітеративність |
| Kanban | 8–9 | Тестування та стабілізація | Потік завдань | Гнучкість |

Waterfall дозволяє послідовно виконувати
аналіз вимог та проєктування.

Scrum дозволяє реалізовувати функціональні
можливості протягом окремих спринтів.

Kanban дозволяє організувати потік завдань
із тестування та виправлення помилок.

Для підтримки Tuning-shop доцільно
використовувати Kanban, а для великих
функціональних змін — Scrum.

Порівняння має якісний характер, оскільки
завдання різних фаз відрізнялися за складністю.

За матеріалами ЛР №4 конкретним прикладом каскадної
фази є зміна вимог CR-01 та перехід до базової
лінії requirements-baseline-v1.1.

Особистий внесок — діаграма послідовності UC-04.

[Матеріали ЛР №4](lab-04.md)

[Порівняння процесів](../release/process-comparison.md)

## 15. Оцінка готовності до випуску

| Критерій | Статус |
|---|---|
| Модульні тести | PASS |
| Production build | PASS |
| Підготовка пакета | PASS |
| SHA-256 | PASS |
| Статичне розгортання | PASS |
| UML-діаграма | PASS |
| Frontend rollback | PASS |
| Frontend restore | PASS |
| Backend integration | NOT VERIFIED |
| Database compatibility | NOT VERIFIED |
| Independent team verification | NOT VERIFIED |

Рішення щодо frontend: CONDITIONAL GO.

Рішення щодо повного випуску: NO-GO до
завершення необхідних інтеграційних перевірок.

Фінальний тег v2.1.0 усього продукту
не створюється передчасно.

## 16. Документація випуску

- [Release Readiness](../release/readiness.md)
- [Release Manifest](../release/release-manifest.md)
- [Deployment Guide](../release/deployment.md)
- [Rollback](../release/rollback.md)
- [Release Notes](../release/release-notes.md)
- [Process Comparison](../release/process-comparison.md)
- [UML Deployment Diagram](../release/diagrams/deployment.png)

## 17. Висновок

Під час лабораторної роботи підготовлено
frontend-пакет програмного продукту Tuning-shop.

Успішно виконано дев'ять модульних тестів,
збирання frontend, архівування та перевірку
контрольної суми SHA-256.

Перевірено розгортання, відкат до попередньої
версії та повернення актуального пакета.

Створено UML-діаграму розгортання, документацію
випуску та порівняння процесів Waterfall,
Scrum і Kanban.

Отримані результати підтверджують готовність
frontend до наступного етапу інтеграції.

Повна готовність програмного продукту
потребує перевірки backend, бази даних
та основного бізнес-сценарію.
