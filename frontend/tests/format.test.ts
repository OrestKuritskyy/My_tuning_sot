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
