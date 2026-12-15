import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { StatusActions } from "@/components/StatusActions";
import { api, ApiError } from "@/lib/api";
import type { OrderDetails } from "@/lib/types";

vi.mock("@/lib/api", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/lib/api")>();

  return {
    ...actual,
    api: {
      ...actual.api,
      post: vi.fn(),
    },
  };
});

function createOrder(
  allowedActions: OrderDetails["allowedActions"],
  status: OrderDetails["status"] = "New"
): OrderDetails {
  return {
    id: 1,
    number: "ORD-001",
    createdAt: "2026-12-15T10:00:00Z",
    clientRequest: "",
    status,
    statusName: "Нове",
    issuedAt: null,
    cancelReason: null,
    client: {
      id: 1,
      fullName: "Test Client",
      phone: "0000000000",
      email: null,
    },
    car: {
      id: 1,
      clientId: 1,
      make: "BMW",
      model: "M3",
      year: 2020,
      vin: "TESTVIN",
      plateNumber: "TEST",
    },
    works: [],
    doneCount: 0,
    workCount: 0,
    progress: "0/0",
    allWorksDone: false,
    totalEstimate: 0,
    canEditWorks: false,
    allowedActions,
    history: [],
  };
}

const apply = vi.fn(
  async (action: () => Promise<OrderDetails>, _notice: string) => {
    await action();
  }
);

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(api.post).mockResolvedValue(createOrder([]));
});

describe("StatusActions", () => {
  it("startWork_New_SendsCorrectRequest", async () => {
    render(
      <StatusActions
        order={createOrder(["startWork"])}
        apply={apply}
      />
    );

    await userEvent.click(
      screen.getByRole("button", { name: "Передати в роботу" })
    );

    expect(api.post).toHaveBeenCalledWith(
      "/api/orders/1/start-work"
    );
  });

  it("markReady_InProgress_SendsCorrectRequest", async () => {
    render(
      <StatusActions
        order={createOrder(["markReady"], "InProgress")}
        apply={apply}
      />
    );

    await userEvent.click(
      screen.getByRole("button", { name: "Позначити готовим" })
    );

    expect(api.post).toHaveBeenCalledWith(
      "/api/orders/1/mark-ready"
    );
  });

  it("issue_Ready_SendsCorrectRequest", async () => {
    render(
      <StatusActions
        order={createOrder(["issue"], "Ready")}
        apply={apply}
      />
    );

    await userEvent.click(
      screen.getByRole("button", { name: "Видати автомобіль" })
    );

    expect(api.post).toHaveBeenCalledWith(
      "/api/orders/1/issue"
    );
  });

  it("cancel_WithReason_SendsCorrectRequest", async () => {
    render(
      <StatusActions
        order={createOrder(["cancel"])}
        apply={apply}
      />
    );

    await userEvent.click(
      screen.getByRole("button", { name: "Скасувати замовлення" })
    );

    await userEvent.type(
      screen.getByRole("textbox"),
      "Відмова клієнта"
    );

    await userEvent.click(
      screen.getByRole("button", { name: "Підтвердити скасування" })
    );

    expect(api.post).toHaveBeenCalledWith(
      "/api/orders/1/cancel",
      { reason: "Відмова клієнта" }
    );
  });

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
      screen.getByRole("button", { name: "Скасувати замовлення" })
    );

    await userEvent.click(
      screen.getByRole("button", { name: "Підтвердити скасування" })
    );

    expect(
      await screen.findByText("Вкажіть причину скасування")
    ).toBeInTheDocument();
  });

  it("render_FinalStatus_HidesActionButtons", () => {
    render(
      <StatusActions
        order={createOrder([], "Issued")}
        apply={apply}
      />
    );

    expect(screen.queryAllByRole("button")).toHaveLength(0);

    expect(
      screen.getByText("Замовлення у фінальному статусі — лише перегляд.")
    ).toBeInTheDocument();
  });
});
