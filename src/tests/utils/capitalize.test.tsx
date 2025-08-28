import { describe, it, expect } from "vitest";
import { capitalize } from "@/utils/capitalize";

describe("capitalize", () => {
  it("Deve retornar string vazia se o texto for undefined", () => {
    expect(capitalize()).toBe("");
  });

  it("Deve retornar string vazia se o texto for vazio", () => {
    expect(capitalize("")).toBe("");
  });

  it("Deve capitalizar a primeira letra e colocar o restante em minúsculas", () => {
    expect(capitalize("hello")).toBe("Hello");
    expect(capitalize("HELLO")).toBe("Hello");
    expect(capitalize("hELLo")).toBe("Hello");
  });

  it("Deve manter apenas a primeira letra maiúscula se já estiver correta", () => {
    expect(capitalize("Hello")).toBe("Hello");
  });
});
