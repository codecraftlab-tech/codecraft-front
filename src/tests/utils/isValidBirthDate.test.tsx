import { describe, it, expect } from "vitest";
import { isValidBirthDate } from "@/utils/isValidBirthDate";

describe("isValidBirthDate", () => {
  it("Deve retornar false se o valor for vazio", () => {
    expect(isValidBirthDate("")).toBe(false);
    expect(isValidBirthDate(undefined)).toBe(false);
  });

  it("Deve retornar false se o formato não for YYYY-MM-DD", () => {
    expect(isValidBirthDate("01-01-2000")).toBe(false);
    expect(isValidBirthDate("2000/01/01")).toBe(false);
    expect(isValidBirthDate("20000101")).toBe(false);
  });

  it("Deve retornar false se a data for inválida", () => {
    expect(isValidBirthDate("2000-13-01")).toBe(false);
    expect(isValidBirthDate("2000-02-30")).toBe(false);
  });

  it("Deve retornar false se a data for no futuro ou hoje", () => {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    const todayStr = `${yyyy}-${mm}-${dd}`;
    expect(isValidBirthDate(todayStr)).toBe(false);

    const futureStr = `${yyyy + 1}-01-01`;
    expect(isValidBirthDate(futureStr)).toBe(false);
  });

  it("Deve retornar true para datas válidas antes de ontem", () => {
    expect(isValidBirthDate("2000-01-01")).toBe(true);
    expect(isValidBirthDate("1995-12-31")).toBe(true);
  });
});
