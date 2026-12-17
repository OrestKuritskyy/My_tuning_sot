# Результати статичного аналізу SonarQube

Проєкт: Tuning-shop Frontend
Версія: 2.1.0
Гілка: lab-09-quality
Дата фінального аналізу: 17.12.2026

## Інструменти

- SonarQube Community Build 26.12.0
- SonarScanner CLI 8.5.0
- Quality Profile: Sonar way core
- Quality Gate: Sonar way

## Версії коду

Початковий коміт: ea672f2
Коміт виправлень: 57d2aa7
Фінальний коміт аналізу: b224815

## Порівняння результатів

| Показник | До | Після |
|---|---:|---:|
| Security Rating | A | A |
| Reliability Rating | C | A |
| Maintainability Rating | A | A |
| Security Issues | 0 | 0 |
| Reliability Issues | 4 | 0 |
| Maintainability Issues | 0 | 0 |
| Coverage | 0% | 13.4% |
| Duplications | 0% | 0% |
| Security Hotspots | 0 | 0 |
| Quality Gate | Passed | Passed |

## Виправлені проблеми

Виявлено чотири випадки floating promises.

Файли:

- frontend/app/orders/view/page.tsx
- frontend/components/forms.tsx
- frontend/components/useLoad.ts

Для явного позначення асинхронних викликів,
результат яких не очікується, використано void.
Наявну обробку помилок збережено.

## Регресійне тестування

- Тестових файлів: 2
- Успішних тестів: 9
- Невдалих тестів: 0
- Тривалість: 766 ms

## Фінальний аналіз

- Індексовано файлів: 28
- Проаналізовано JS/TS/CSS файлів: 27
- Тривалість запуску: 7.521 s
- LCOV імпортовано успішно.
- Git SCM: опрацьовано 3 з 3 файлів.
- ANALYSIS SUCCESSFUL
- EXECUTION SUCCESS

## Обмеження

Загальне покриття frontend становить 13.4%.
Зростання показника пов'язане з імпортом LCOV.
Аналіз залежностей SCA не проводився.
Community Build має обмежений аналіз безпеки.
Backend та база даних не аналізувалися.

## Висновок

Усі чотири виявлені проблеми усунено.
Показник Reliability покращено з C до A.
Регресійні тести пройдено успішно.
Quality Gate має статус Passed.
