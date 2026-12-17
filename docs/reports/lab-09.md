# Лабораторна робота №9

## Аналіз якості та стабілізація у канбані

**Проєкт:** Tuning-shop — система управління тюнінг-ательє

**Виконав:** Курицький Орест

**Група:** ТР-41

**Компонент:** Frontend

**Гілка:** lab-09-quality

---

## 1. Мета роботи

Опанувати методи оцінювання якості програмного забезпечення,
використання засобів статичного аналізу програмного коду,
регресійного та нефункціонального тестування.

Навчитися визначати проблеми якості, усувати їх, проводити
повторний аналіз та оцінювати готовність програмного продукту
до формування Release Candidate.

Організувати виконання завдань за допомогою Kanban.

## 2. Постановка завдання

У межах лабораторної роботи необхідно:

1. Сформувати профіль якості програмного продукту.
2. Налаштувати статичний аналіз SonarQube.
3. Провести початковий аналіз програмного коду.
4. Виправити виявлені проблеми.
5. Виконати регресійне тестування.
6. Налаштувати вимірювання Code Coverage.
7. Провести тестування продуктивності Apache JMeter.
8. Сформувати HTML-звіт тестування.
9. Провести фінальний статичний аналіз.
10. Створити UML-діаграму компонентів.
11. Організувати завдання на Kanban-дошці.
12. Оцінити готовність програмного продукту до RC2.

Робота виконується для frontend-частини Tuning-shop.
Backend та база даних не змінюються.

## 3. Використані технології

| Технологія | Призначення |
|---|---|
| Next.js 16.5.2 | Frontend-фреймворк |
| React | Створення компонентів |
| TypeScript | Розробка та типізація |
| Node.js 24.21.0 | Середовище виконання |
| npm 11.19.0 | Управління залежностями |
| SonarQube Community Build 26.12.0 | Статичний аналіз |
| SonarScanner CLI 8.5.0 | Запуск статичного аналізу |
| Docker Desktop | Запуск SonarQube |
| Vitest 5.1.2 | Модульне тестування |
| React Testing Library | Тестування React-компонентів |
| V8 Coverage | Вимірювання покриття |
| Apache JMeter 5.6.3 | Тестування продуктивності |
| PlantUML 1.2026.10 | Створення UML-діаграм |
| Graphviz | Генерація зображень діаграм |
| Git | Контроль версій |
| GitHub Projects | Управління завданнями |

## 4. Профіль якості

Для оцінювання якості frontend визначено такі критерії:

| Показник | Критерій приймання |
|---|---|
| Quality Gate | Passed |
| Security Issues | 0 |
| Reliability Issues | 0 |
| Maintainability Issues | 0 |
| Code Duplications | Не більше 3% |
| Unit Tests | 100% успішних |
| Production Build | Без помилок |
| JMeter Samples | 200 |
| JMeter Error Rate | 0% |
| JMeter p95 | Не більше 500 ms |

Code Coverage використовується як додатковий показник
для визначення залишкових ризиків.

Рекомендоване покриття нового коду становить 80%.

Профіль якості задокументовано ретроспективно.
Критерій p95 визначено перед основним тестуванням JMeter.

Повний документ:

[Quality Profile](../quality/profile.md)

## 5. Налаштування SonarQube

Для проведення статичного аналізу використано
SonarQube Community Build.

SonarQube запущено в Docker-контейнері:

```bash
docker start sonarqube-lab09
```

Перевірка стану сервера:

```bash
curl http://127.0.0.1:9001/api/system/status
```

Адреса локального сервера:

http://localhost:9001

У SonarQube створено проєкт:

- Project Name: Tuning-shop Frontend.
- Project Key: Tuning-shop-Frontend.
- Project Version: 2.1.0.

Для запуску статичного аналізу використано
SonarScanner CLI.

### 5.1. Конфігурація SonarScanner

Файл `frontend/sonar-project.properties`:

```properties
sonar.projectKey=Tuning-shop-Frontend
sonar.projectName=Tuning-shop Frontend
sonar.projectVersion=2.1.0
sonar.sources=app,components,lib
sonar.tests=tests
sonar.exclusions=**/node_modules/**,**/.next/**,**/coverage/**
sonar.sourceEncoding=UTF-8
sonar.host.url=http://localhost:9001

sonar.javascript.lcov.reportPaths=coverage/lcov.info
```

Параметр `sonar.sources` визначає каталоги
програмного коду для аналізу.

Параметр `sonar.tests` визначає каталог тестів.

Параметр `sonar.exclusions` виключає залежності,
результати компіляції та файли покриття.

Параметр `sonar.javascript.lcov.reportPaths`
визначає шлях до звіту покриття.

Для авторизації використовується токен SonarQube.
Токен не зберігається у репозиторії.

Приклад запуску з каталогу frontend після
налаштування змінної середовища SONAR_TOKEN:

```bash
cd frontend
sonar-scanner
```

## 6. Початковий статичний аналіз

Початковий аналіз проведено до виправлення
проблем програмного коду.

Початковий коміт:

`ea672f2`

### 6.1. Результати початкового аналізу

| Показник | Результат |
|---|---|
| Quality Gate | Passed |
| Security Rating | A |
| Reliability Rating | C |
| Maintainability Rating | A |
| Security Issues | 0 |
| Reliability Issues | 4 |
| Maintainability Issues | 0 |
| Code Coverage | 0% |
| Code Duplications | 0.0% |
| Security Hotspots | 0 |

Показник Code Coverage дорівнював 0%,
оскільки звіт LCOV ще не імпортувався.

Під час аналізу виявлено чотири проблеми
floating promises у трьох файлах.

### 6.2. Виявлені проблеми

| № | Файл | Проблема |
|---|---|---|
| 1 | app/orders/view/page.tsx | Floating Promise |
| 2 | components/forms.tsx | Floating Promise у ClientForm |
| 3 | components/forms.tsx | Floating Promise у CarForm |
| 4 | components/useLoad.ts | Floating Promise |

Floating Promise — це асинхронна операція,
результат якої не очікується та не обробляється
явно в місці виклику.

Такі виклики можуть призводити до проблем
з обробкою відхилених Promise.

## 7. Виправлення програмного коду

Для усунення виявлених проблем використано
оператор void.

Він явно позначає, що результат асинхронного
виклику не очікується.

У цьому випадку функції вже містять внутрішню
логіку обробки помилок.

Сам оператор void не перехоплює помилки Promise.

### 7.1. Виправлення WorkRow

Файл:

`frontend/app/orders/view/page.tsx`

До виправлення:

```typescript
part.run(async () => {
```

Після виправлення:

```typescript
void part.run(async () => {
```

Зміна явно позначає асинхронний виклик
у компоненті роботи замовлення.

### 7.2. Виправлення ClientForm

Файл:

`frontend/components/forms.tsx`

До виправлення:

```typescript
form.run(() => onSubmit(form.values));
```

Після виправлення:

```typescript
void form.run(() => onSubmit(form.values));
```

### 7.3. Виправлення CarForm

Файл:

`frontend/components/forms.tsx`

До виправлення:

```typescript
form.run(() => onSubmit(form.values));
```

Після виправлення:

```typescript
void form.run(() => onSubmit(form.values));
```

В обох формах збережено наявну логіку
виконання асинхронних операцій та обробки помилок.

### 7.4. Виправлення useLoad

Файл:

`frontend/components/useLoad.ts`

До виправлення:

```typescript
reload();
```

Після виправлення:

```typescript
void reload();
```

Зміна виконана для асинхронного завантаження
даних у React Hook.

### 7.5. Результат виправлень

Змінено три файли програмного коду.

Усього виконано чотири заміни асинхронних викликів.

Git commit:

`57d2aa7`

Fix floating promises in frontend forms and data loading.

## 8. Регресійне тестування

Після виправлення програмного коду проведено
повторний запуск модульних тестів,
створених у лабораторній роботі №8.

Команда запуску:

```bash
cd frontend
npm test
```

### 8.1. Перевірені сценарії

| № | Тест | Результат |
|---|---|---|
| 1 | startWork_New_SendsCorrectRequest | Passed |
| 2 | markReady_InProgress_SendsCorrectRequest | Passed |
| 3 | issue_Ready_SendsCorrectRequest | Passed |
| 4 | cancel_WithReason_SendsCorrectRequest | Passed |
| 5 | cancel_ValidationError_DisplaysError | Passed |
| 6 | render_FinalStatus_HidesActionButtons | Passed |
| 7 | orderStatusNames_New_ReturnsCorrectName | Passed |
| 8 | orderStatusNames_InProgress_ReturnsCorrectName | Passed |
| 9 | statusTone_Cancelled_ReturnsRedStyle | Passed |

### 8.2. Приклад модульного тесту

```typescript
it("startWork_New_SendsCorrectRequest", async () => {
    render(
        <StatusActions
            order={createOrder(["startWork"])}
            apply={apply}
        />
    );

    await userEvent.click(
        screen.getByRole("button", {
            name: "Передати в роботу"
        })
    );

    expect(api.post).toHaveBeenCalledWith(
        "/api/orders/1/start-work"
    );
});
```

Тест перевіряє формування правильного API-виклику
під час зміни статусу замовлення.

API замінено тестовим об'єктом Mock,
тому реальний HTTP-запит до backend не виконується.

### 8.3. Результати регресійного тестування

| Показник | Результат |
|---|---|
| Test Files | 2/2 |
| Passed Tests | 9/9 |
| Failed Tests | 0 |
| Success Rate | 100% |
| Фінальний запуск із Coverage | 766 ms |

Усі наявні тести пройшли успішно.

Це підтверджує відсутність виявлених регресій
у перевірених сценаріях.

Наявні тести не покривають безпосередньо
всі чотири виправлені асинхронні виклики.

### 8.4. Перевірка компіляції

```bash
npm run build
```

Результати:

- Next.js 16.5.2.
- Компіляція виконана успішно.
- Перевірка TypeScript виконана успішно.
- Згенеровано 14 із 14 статичних сторінок.
- Помилки збірки відсутні.

## 9. Налаштування Code Coverage

Для вимірювання покриття програмного коду
використано Vitest Coverage V8.

Команда запуску:

```bash
npm test -- --coverage \
--coverage.reporter=text \
--coverage.reporter=lcov
```

У результаті сформовано файл:

`frontend/coverage/lcov.info`

Файл використовується SonarQube
для аналізу покриття програмного коду.

### 9.1. Результати Vitest Coverage

| Файл | Statements % | Branch % | Functions % | Lines % |
|---|---:|---:|---:|---:|
| All reported files | 47.77 | 22.89 | 38.88 | 49.36 |
| components | 57.44 | 36.17 | 45.83 | 56.09 |
| StatusActions.tsx | 95.65 | 81.81 | 90.00 | 94.73 |
| ui.tsx | 20.83 | 22.22 | 14.28 | 22.72 |
| lib | 37.20 | 5.55 | 25.00 | 42.10 |
| api.ts | 20.00 | 4.34 | 25.00 | 21.73 |
| format.ts | 61.11 | 7.69 | 25.00 | 73.33 |

### 9.2. Аналіз результатів

Найвище покриття має компонент StatusActions,
для якого в лабораторній роботі №8
було створено модульні тести.

Покриття рядків StatusActions становить 94.73%.

Загальне покриття рядків файлів,
включених до звіту Vitest, становить 49.36%.

Після імпорту LCOV загальне покриття
за даними SonarQube становить 13.4%.

Показники відрізняються через різний обсяг
аналізованого програмного коду.

Нові модульні тести в межах цієї роботи
не створювалися.

Git commit:

`b224815`

Configure frontend coverage and SonarQube analysis.

Детальні результати:

[Coverage Results](../quality/evidence/coverage-results.md)

## 10. Нефункціональне тестування Apache JMeter

Для перевірки продуктивності використано
Apache JMeter 5.6.3.

Об'єкт тестування — HTTP-відповідь локального
сервера зі статичною frontend-сторінкою
перегляду замовлення.

### 10.1. Підготовка frontend

```bash
cd frontend
npm run build
npx serve@latest out -l 3000
```

Адреса тестування:

http://localhost:3000/orders/view/

### 10.2. Налаштування Test Plan

| Параметр | Значення |
|---|---|
| Protocol | HTTP |
| Server Name | localhost |
| Port | 3000 |
| Method | GET |
| Path | /orders/view/ |
| Number of Threads | 1 |
| Ramp-up Period | 1 секунда |
| Warm-up Requests | 20 |
| Main Requests | 200 |

Фрагмент конфігурації Thread Group:

```xml
<intProp name="ThreadGroup.num_threads">
    1
</intProp>

<intProp name="ThreadGroup.ramp_time">
    1
</intProp>

<stringProp name="LoopController.loops">
    200
</stringProp>
```

Перед основним тестуванням виконано
прогрівальні запити.

Основний запуск проведено окремо,
з новим файлом результатів.

### 10.3. Запуск тестування

З кореневого каталогу репозиторію:

```bash
jmeter -n \
-t docs/quality/jmeter/orders.jmx \
-l docs/quality/evidence/frontend-final.jtl
```

Параметр `-n` запускає JMeter
без графічного інтерфейсу.

Параметр `-t` визначає файл тестового плану.

Параметр `-l` визначає файл результатів.

Для повторного запуску необхідно
використати новий JTL-файл.

### 10.4. Результати тестування

| Показник | Результат |
|---|---:|
| Total Samples | 200 |
| Successful Samples | 200 |
| Failed Samples | 0 |
| Error Rate | 0.00% |
| Average Response Time | 0.45 ms |
| Minimum Response Time | 0 ms |
| Maximum Response Time | 11 ms |
| Median | 0 ms |
| p90 | 1 ms |
| p95 | 1 ms |
| p99 | 2.99 ms |
| Throughput | 1694.92 requests/sec |
| APDEX | 1.000 |

Показники наведено за HTML Dashboard.

Нульові значення часу відповіді пояснюються
мілісекундною точністю вимірювання.

### 10.5. Перевірка HTTP-кодів

```bash
awk -F',' 'NR>1 {print $4}' \
docs/quality/evidence/frontend-final.jtl \
| sort | uniq -c
```

Результат:

```text
200 200
```

Усі 200 запитів повернули HTTP 200 OK.

Перевірка кількості рядків:

```bash
wc -l docs/quality/evidence/frontend-final.jtl
```

Результат:

```text
201
```

Файл містить один рядок заголовка
та 200 рядків результатів.

### 10.6. Генерація HTML-звіту

```bash
jmeter -g docs/quality/evidence/frontend-final.jtl \
-o docs/quality/evidence/jmeter-report
```

Для повторної генерації необхідно
використати новий або порожній каталог.

Відкриття звіту:

```bash
open docs/quality/evidence/jmeter-report/index.html
```

HTML Dashboard містить статистику,
графіки часу відповіді, процентилі,
пропускну здатність та APDEX.

### 10.7. Аналіз продуктивності

Фактичний p95 становить 1 ms
при допустимому значенні 500 ms.

Відсоток помилок становить 0%.

Визначені критерії локального
frontend-тестування виконано.

Тестування проводилося з одним потоком.
Отримані показники не характеризують
продуктивність усієї системи під навантаженням.

Backend, API, база даних та виконання
JavaScript у браузері не тестувалися.

Початкове вимірювання продуктивності
до виправлення коду відсутнє.

Незалежне повторне тестування іншим
учасником команди не підтверджено.

### 10.8. Матеріали тестування

- [JMeter Test Plan](../quality/jmeter/orders.jmx)
- [JTL Results](../quality/evidence/frontend-final.jtl)
- [HTML Dashboard](../quality/evidence/jmeter-report/index.html)
- [Performance Results](../quality/evidence/performance-results.md)

Для перегляду інтерактивного HTML Dashboard
необхідно відкрити його локально
разом з усіма супровідними файлами.

## 11. Фінальний статичний аналіз

Після виправлення програмного коду
та налаштування Code Coverage
виконано повторний аналіз SonarQube.

Перевірений коміт:

`b224815`

Фінальний аналіз проведено 17.12.2026.

### 11.1. Порівняння результатів

| Показник | До виправлення | Після виправлення |
|---|---|---|
| Quality Gate | Passed | Passed |
| Security Rating | A | A |
| Reliability Rating | C | A |
| Maintainability Rating | A | A |
| Security Issues | 0 | 0 |
| Reliability Issues | 4 | 0 |
| Maintainability Issues | 0 | 0 |
| Code Coverage | 0% | 13.4% |
| Code Duplications | 0.0% | 0.0% |
| Security Hotspots | 0 | 0 |

### 11.2. Аналіз покращень

Кількість виявлених проблем надійності
зменшилася з чотирьох до нуля.

Reliability Rating покращено з C до A.

Code Coverage збільшився з 0% до 13.4%
внаслідок імпорту результатів наявних тестів.

Quality Gate успішно пройдено.

Відсутність виявлених проблем безпеки
не гарантує повної безпеки програмного продукту.

SonarQube Community Build має обмежені
можливості аналізу безпеки.

Детальні результати:

[Static Analysis Results](../quality/evidence/static-results.md)

## 12. UML-діаграма компонентів

Для відображення архітектури frontend
створено UML Component Diagram.

Діаграма побудована на основі
фактичної структури файлів
та імпортів програмного коду.

![UML Component Diagram](../quality/diagrams/components.png)

### 12.1. Основні компоненти

| Компонент | Призначення |
|---|---|
| Root Layout | Основна структура застосунку |
| AppShell | Навігація та оболонка |
| Pages | Сторінки програмного продукту |
| Authentication | Авторизація |
| OrdersTable | Відображення замовлень |
| StatusActions | Управління статусами |
| Forms | Форми введення даних |
| WorkFields | Поля робіт замовлення |
| UI Components | Спільні елементи інтерфейсу |
| useLoad | Завантаження даних |
| useMasters | Завантаження списку майстрів |
| API Client | Взаємодія з backend |
| Formatting | Форматування даних |
| Type Definitions | Типізація даних |

Backend API відображено як зовнішній компонент.

Сторінки згруповано за функціональним
призначенням. Частину залежностей типізації
опущено для читабельності.

### 12.2. Генерація діаграми

```bash
plantuml -tpng docs/quality/diagrams/components.puml
```

Вихідний код:

[PlantUML Source](../quality/diagrams/components.puml)

## 13. Управління завданнями Kanban

Для організації виконання лабораторної роботи
створено GitHub Project:

**Tuning-shop — Lab 09 Quality**

Дошка містить три колонки:

- Todo.
- In Progress.
- Done.

Створено 15 GitHub Issues.

| Issue | Завдання |
|---|---|
| #8 | Create UML component diagram |
| #9 | Evaluate RC2 release readiness |
| #10 | Write Lab 09 report |
| #11 | Create Pull Request |
| #12 | Update Kanban board |
| #13 | Prepare quality evidence |
| #14 | Configure SonarQube static analysis |
| #15 | Run baseline quality analysis |
| #16 | Fix four floating promises |
| #17 | Run regression tests |
| #18 | Configure code coverage |
| #19 | Run JMeter performance testing |
| #20 | Generate JMeter HTML report |
| #21 | Run final SonarQube analysis |
| #22 | Create quality profile |

Для завдань визначено описи,
критерії приймання та статуси виконання.

Початковий зафіксований стан дошки:

| Колонка | Кількість |
|---|---:|
| Todo | 4 |
| In Progress | 2 |
| Done | 9 |
| Разом | 15 |

Раніше виконані технічні завдання
внесено ретроспективно.

[GitHub Projects](https://github.com/OrestKuritskyy/My_tuning_sot/projects)

[GitHub Issues](https://github.com/OrestKuritskyy/My_tuning_sot/issues)

## 14. Оцінка готовності до RC2

На основі проведених перевірок
сформовано оцінку готовності frontend
до командної інтеграції.

| Критерій | Результат | Статус |
|---|---|---|
| Quality Gate | Passed | PASS |
| Security Issues | 0 | PASS |
| Reliability Issues | 0 | PASS |
| Maintainability Issues | 0 | PASS |
| Code Duplications | 0.0% | PASS |
| Unit Tests | 9/9 | PASS |
| Production Build | Successful | PASS |
| JMeter Samples | 200 | PASS |
| JMeter Error Rate | 0.00% | PASS |
| JMeter p95 | 1 ms | PASS |

### 14.1. Залишкові ризики

- Низьке загальне покриття frontend тестами.
- Відсутність повного інтеграційного тестування.
- Обмежені можливості аналізу безпеки.
- Відсутність тестування backend та бази даних.
- Відсутність незалежного повторного тестування.
- Обмежений сценарій тестування JMeter.

### 14.2. Рішення

**Frontend: CONDITIONAL GO.**

Frontend пройшов визначені критерії
та може бути переданий на командну інтеграцію.

Готовність повного релізу v2.1.0-rc.2
не підтверджена.

Формування фінального RC2-тегу потребує
перевірки backend, API, бази даних
та погодження команди.

[Release Readiness](../quality/release-readiness.md)

## 15. Контроль версій

Робота виконувалася в окремій Git-гілці:

`lab-09-quality`

Основні коміти:

| Commit | Опис |
|---|---|
| 57d2aa7 | Fix floating promises in frontend forms and data loading |
| b224815 | Configure frontend coverage and SonarQube analysis |
| 84ae18a | Add Lab 09 quality evidence and UML component diagram |

[Гілка лабораторної роботи](https://github.com/OrestKuritskyy/My_tuning_sot/tree/lab-09-quality)

Backend та база даних у межах
цієї лабораторної роботи не змінювалися.

## 16. Структура документації

```text
docs/
├── reports/
│   └── lab-09.md
└── quality/
    ├── profile.md
    ├── release-readiness.md
    ├── diagrams/
    │   ├── components.puml
    │   └── components.png
    ├── evidence/
    │   ├── static-results.md
    │   ├── coverage-results.md
    │   ├── performance-results.md
    │   ├── frontend-final.jtl
    │   └── jmeter-report/
    │       └── index.html
    └── jmeter/
        └── orders.jmx
```

## 17. Висновок

Під час виконання лабораторної роботи №9
було проведено аналіз якості frontend-частини
програмного продукту Tuning-shop.

За допомогою SonarQube виявлено та виправлено
чотири проблеми асинхронних викликів.
Після повторного аналізу кількість проблем
надійності зменшилася до нуля,
а Reliability Rating покращено з C до A.

Усі дев'ять модульних тестів пройшли успішно.
Production Build виконано без помилок.
Налаштовано вимірювання покриття коду тестами
та імпорт результатів у SonarQube.

За допомогою Apache JMeter виконано
200 HTTP-запитів до локальної frontend-сторінки.
Усі запити завершилися успішно,
а показник p95 становив 1 ms.

Створено UML-діаграму компонентів,
профіль якості та Kanban-дошку.

Frontend відповідає визначеним критеріям
проведених перевірок і може бути переданий
на командну інтеграцію.

Для підтвердження готовності повного релізу
необхідно провести додаткове тестування
backend, API та бази даних,
а також підвищити покриття коду тестами.

