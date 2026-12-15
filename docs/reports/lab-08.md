# Лабораторна робота №8. Модульне тестування

**Проєкт:** Tuning-shop

**Виконав:** Курицький Орест

**Група:** ТР-41

## 1. Мета роботи

Опанувати принципи модульного тестування програмного
забезпечення, використання тестових двійників та
підготовки програмного коду до ізольованого тестування.

## 2. Обрана User Story

User Story №2 — зміна статусу замовлення (UC-04).

Роль користувача: менеджер.

Для тестування обрано frontend-компонент, який відповідає
за зміну статусу замовлення, скасування замовлення
та відображення доступних дій.

Основний сценарій зміни статусів:

New → InProgress → Ready → Issued

Скасування замовлення можливе, якщо відповідна дія
дозволена сервером.

## 3. Використані технології

- TypeScript
- React
- Next.js 16.5.2
- Vitest 5.1.2
- React Testing Library
- jest-dom
- jsdom
- Git та GitHub

## 4. Структура файлів

```text
frontend/
├── app/orders/view/page.tsx
├── components/
│   └── StatusActions.tsx
├── tests/
│   ├── format.test.ts
│   └── StatusActions.test.tsx
├── vitest.config.mts
├── vitest.setup.ts
└── package.json
```

## 5. Налаштування середовища тестування

Створено конфігураційний файл
[vitest.config.mts](../../frontend/vitest.config.mts).

```typescript
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./", import.meta.url)),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    include: ["tests/**/*.test.{ts,tsx}"],
  },
});
```

Плагін React забезпечує підтримку React-компонентів.
jsdom імітує браузерне середовище без запуску браузера.
Параметр include визначає розташування тестових файлів.
setupFiles визначає файл підготовки середовища.

Також створено файл
[vitest.setup.ts](../../frontend/vitest.setup.ts).

```typescript
import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { afterEach } from "vitest";

afterEach(() => {
  cleanup();
});
```

Бібліотека jest-dom додає методи перевірки HTML-елементів.
Функція cleanup очищає тестове середовище після кожного тесту.

## 6. Підготовка компонента до тестування

Компонент StatusActions було винесено зі сторінки
замовлення в окремий файл:

[StatusActions.tsx](../../frontend/components/StatusActions.tsx)

Це дозволило тестувати компонент незалежно від інших
частин сторінки без зміни його основної логіки.

### 6.1. Назви доступних дій

```typescript
const actionLabels = {
  startWork: "Передати в роботу",
  markReady: "Позначити готовим",
  issue: "Видати автомобіль",
} as const;
```

Об'єкт визначає текст кнопок, які використовуються
для зміни статусу замовлення.

### 6.2. Маршрути API

```typescript
const routes = {
  startWork: "start-work",
  markReady: "mark-ready",
  issue: "issue"
} as const;
```

Кожній дії відповідає окремий маршрут API.

### 6.3. Перевірка доступних дій

```tsx
if (order.allowedActions.length === 0)
  return <p className="text-sm text-zinc-500">
    Замовлення у фінальному статусі — лише перегляд.
  </p>;
```

Якщо сервер не повернув доступних дій, компонент
не відображає кнопки зміни статусу.

### 6.4. Виконання запиту

```tsx
<Button
  key={a}
  onClick={() => apply(
    () => api.post(`/api/orders/${order.id}/${routes[a]}`),
    `Виконано: ${actionLabels[a].toLowerCase()}.`
  )}
>
  {actionLabels[a]}
</Button>
```

Після натискання кнопки викликається функція apply,
яка виконує відповідний POST-запит.

### 6.5. Обробка помилок скасування

```typescript
try {
  await apply(
    () => api.post(`/api/orders/${order.id}/cancel`, { reason }),
    "Замовлення скасовано."
  );
} catch (err) {
  if (err instanceof ApiError)
    setReasonError(err.fields.reason ?? err.message);
}
```

У разі помилки API компонент відображає повідомлення
біля поля введення причини скасування.

## 7. Використання тестових двійників

Для ізольованого тестування використано Mock API.

Mock — тестовий двійник, який замінює реальну залежність
і дозволяє контролювати її поведінку під час тестування.

Файл:
[StatusActions.test.tsx](../../frontend/tests/StatusActions.test.tsx)

```typescript
vi.mock("@/lib/api", async (importOriginal) => {
  const actual =
    await importOriginal<typeof import("@/lib/api")>();

  return {
    ...actual,
    api: {
      ...actual.api,
      post: vi.fn(),
    },
  };
});
```

Функція vi.mock підміняє модуль API.
Функція vi.fn створює тестову функцію замість api.post.

Інші експорти модуля, зокрема клас ApiError,
залишаються доступними.

```typescript
const apply = vi.fn(
  async (action: () => Promise<OrderDetails>, _notice: string) => {
    await action();
  }
);
```

Тестова функція apply виконує передану їй дію.

```typescript
beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(api.post).mockResolvedValue(createOrder([]));
});
```

Перед кожним тестом очищається історія викликів
Mock-функцій та встановлюється тестова відповідь.

Таким чином, тестування не потребує запуску Backend
або підключення до бази даних.

Замість бібліотеки Moq для .NET використано
відповідні механізми Vitest.

## 8. Реалізація модульних тестів

### 8.1. Тестування форматування статусів

Файл:
[format.test.ts](../../frontend/tests/format.test.ts)

```typescript
import { describe, it, expect } from "vitest";
import { orderStatusNames, statusTone } from "@/lib/format";

describe("Order status", () => {
  it("orderStatusNames_New_ReturnsCorrectName", () => {
    const result = orderStatusNames.New;
    expect(result).toBe("Нове");
  });

  it("orderStatusNames_InProgress_ReturnsCorrectName", () => {
    const result = orderStatusNames.InProgress;
    expect(result).toBe("В роботі");
  });

  it("statusTone_Cancelled_ReturnsRedStyle", () => {
    const result = statusTone("Cancelled");
    expect(result).toBe("bg-rose-100 text-rose-800");
  });
});
```

Ці тести перевіряють правильність українських назв
статусів та CSS-класів скасованого замовлення.

### 8.2. Передача замовлення в роботу

```tsx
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

Тест реалізовано за принципом Arrange–Act–Assert:

- Arrange — створення тестового замовлення.
- Act — натискання кнопки передачі в роботу.
- Assert — перевірка правильності виклику API.

Назва тесту відповідає формату:
метод_сценарій_очікуванийРезультат.

### 8.3. Позначення замовлення готовим

```tsx
it("markReady_InProgress_SendsCorrectRequest", async () => {
  render(
    <StatusActions
      order={createOrder(["markReady"], "InProgress")}
      apply={apply}
    />
  );

  await userEvent.click(
    screen.getByRole("button", {
      name: "Позначити готовим"
    })
  );

  expect(api.post).toHaveBeenCalledWith(
    "/api/orders/1/mark-ready"
  );
});
```

Перевіряється правильність маршруту API після
натискання кнопки позначення замовлення готовим.

### 8.4. Видача автомобіля

```tsx
it("issue_Ready_SendsCorrectRequest", async () => {
  render(
    <StatusActions
      order={createOrder(["issue"], "Ready")}
      apply={apply}
    />
  );

  await userEvent.click(
    screen.getByRole("button", {
      name: "Видати автомобіль"
    })
  );

  expect(api.post).toHaveBeenCalledWith(
    "/api/orders/1/issue"
  );
});
```

Перевіряється виклик API для видачі автомобіля.

### 8.5. Скасування замовлення

```tsx
it("cancel_WithReason_SendsCorrectRequest", async () => {
  render(
    <StatusActions
      order={createOrder(["cancel"])}
      apply={apply}
    />
  );

  await userEvent.click(
    screen.getByRole("button", {
      name: "Скасувати замовлення"
    })
  );

  await userEvent.type(
    screen.getByRole("textbox"),
    "Відмова клієнта"
  );

  await userEvent.click(
    screen.getByRole("button", {
      name: "Підтвердити скасування"
    })
  );

  expect(api.post).toHaveBeenCalledWith(
    "/api/orders/1/cancel",
    { reason: "Відмова клієнта" }
  );
});
```

Тест перевіряє, що введена користувачем причина
скасування передається в API.

### 8.6. Перевірка обробки помилки

```tsx
it("cancel_ValidationError_DisplaysError", async () => {
  vi.mocked(api.post).mockRejectedValueOnce(
    new ApiError(400, {
      code: "validation_failed",
      message: "Помилка валідації",
      fields: {
        reason: "Вкажіть причину скасування",
      },
    })
  );

  render(
    <StatusActions
      order={createOrder(["cancel"])}
      apply={apply}
    />
  );

  await userEvent.click(
    screen.getByRole("button", {
      name: "Скасувати замовлення"
    })
  );

  await userEvent.click(
    screen.getByRole("button", {
      name: "Підтвердити скасування"
    })
  );

  expect(
    await screen.findByText("Вкажіть причину скасування")
  ).toBeInTheDocument();
});
```

Імітується помилка API з HTTP-кодом 400.
Перевіряється, чи відображається відповідне повідомлення
користувачу.

### 8.7. Перевірка фінального статусу

```tsx
it("render_FinalStatus_HidesActionButtons", () => {
  render(
    <StatusActions
      order={createOrder([], "Issued")}
      apply={apply}
    />
  );

  expect(screen.queryAllByRole("button")).toHaveLength(0);

  expect(
    screen.getByText(
      "Замовлення у фінальному статусі — лише перегляд."
    )
  ).toBeInTheDocument();
});
```

Перевіряється відсутність кнопок зміни статусу
та наявність повідомлення про режим перегляду.

## 9. Результати тестування

Для запуску тестів використано команду:

```bash
cd frontend
npm test
```

Результат виконання:

```text
RUN v5.1.2

✓ tests/format.test.ts (3 tests) 2ms
✓ tests/StatusActions.test.tsx (6 tests) 113ms

Test Files  2 passed (2)
Tests       9 passed (9)
Duration    659ms
```

| № | Сценарій | Результат |
|---|---|---|
| 1 | Назва статусу New | Passed |
| 2 | Назва статусу InProgress | Passed |
| 3 | Стиль статусу Cancelled | Passed |
| 4 | Передача замовлення в роботу | Passed |
| 5 | Позначення замовлення готовим | Passed |
| 6 | Видача автомобіля | Passed |
| 7 | Скасування з причиною | Passed |
| 8 | Відображення помилки валідації | Passed |
| 9 | Відсутність кнопок у фінальному статусі | Passed |

Загальна кількість тестів: 9.
Успішно пройдено: 9.
Не пройдено: 0.

## 10. Перевірка збірки проєкту

Додатково виконано команду:

```bash
npm run build
```

Результат:

```text
Next.js 16.5.2

Compiled successfully
Finished TypeScript
Generating static pages (14/14)
Finalizing page optimization
```

Збірка frontend та перевірка TypeScript
завершилися успішно.

## 11. Проблеми під час виконання

Під час встановлення бібліотек виник конфлікт
версій Vitest та @types/node.
Проблему вирішено оновленням залежностей.

Також під час тестування виникла помилка:

```text
Error: Invalid Chai property: toBeInTheDocument
```

Для її усунення було налаштовано імпорт:

```typescript
import "@testing-library/jest-dom/vitest";
```

Після виправлення конфігурації всі тести
пройшли успішно.

Під час усунення вразливостей залежностей
Next.js оновлено до версії 16.5.2.
Після оновлення збірка завершилася успішно.

## 12. Робота з Git

Створено окрему гілку:

`lab-08-frontend-tests`

| Коміт | Опис |
|---|---|
| 1a5dcbb | Add frontend unit testing dependencies |
| 7d4a445 | Configure Vitest and add order status unit tests |
| 2df722f | Fix Vitest setup and DOM matchers |
| e1fced5 | Extract StatusActions into testable component |
| e1a7b88 | Add unit tests for order status actions using mock API |

[Репозиторій проєкту](https://github.com/OrestKuritskyy/My_tuning_sot)

[Історія комітів](https://github.com/OrestKuritskyy/My_tuning_sot/commits/lab-08-frontend-tests/)

## 13. Висновок

Під час виконання лабораторної роботи я ознайомився
з принципами модульного тестування та використанням
тестових двійників.

Налаштував Vitest, підготував компонент StatusActions
до незалежного тестування та реалізував дев'ять
модульних тестів.

За допомогою Mock API перевірив поведінку frontend
без підключення до сервера та бази даних.

Усі дев'ять тестів пройшли успішно.
Збірка проєкту завершилася без помилок.
Результати роботи збережено в Git.

У межах роботи виконано frontend-частину модульного
тестування. Backend та база даних не змінювалися.
Тестування DAL, реального збереження статусів у БД
та вимірювання покриття коду не виконувалися.
