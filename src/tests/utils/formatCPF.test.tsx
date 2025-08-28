import { describe, it, expect } from "vitest";
import { formatCPF } from "@/utils/formatCPF";

describe("formatCPF", () => {
  it("Deve formatar um CPF com 11 dígitos", () => {
    const rawCPF = "12345678909";
    const formatted = formatCPF(rawCPF);
    expect(formatted).toBe("123.456.789-09");
  });

  it("Deve cortar CPF com mais de 11 dígitos", () => {
    const rawCPF = "12345678909876";
    const formatted = formatCPF(rawCPF);
    expect(formatted).toBe("123.456.789-09");
  });

  it("Deve remover caracteres não numéricos antes de formatar", () => {
    const rawCPF = "123.456.789-09";
    const formatted = formatCPF(rawCPF);
    expect(formatted).toBe("123.456.789-09");
  });

  it("Deve formatar CPF incompleto corretamente", () => {
    const rawCPF = "1234567";
    const formatted = formatCPF(rawCPF);
    expect(formatted).toBe("123.456.7");
  });

  it("Deve retornar string vazia se valor for vazio", () => {
    expect(formatCPF("")).toBe("");
    expect(formatCPF(null as unknown as string)).toBe("");
    expect(formatCPF(undefined as unknown as string)).toBe("");
  });
});
