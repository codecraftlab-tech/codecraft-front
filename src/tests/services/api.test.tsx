import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { api } from "@/services/api";

describe("api", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  it("Deve adicionar Authorization header quando token existir no localStorage", async () => {
    const token = "meu-token-de-teste";
    const user = { token };
    localStorage.setItem("loggedInUser", JSON.stringify(user));

    const requestConfig = { headers: new Headers() } as any;

    const interceptedConfig = await (api.interceptors.request as any).handlers[0].fulfilled(requestConfig);

    expect(interceptedConfig.headers.get("Authorization")).toBe(`Bearer ${token}`);
  });

  it("Não deve adicionar Authorization header quando token não existir", async () => {
    localStorage.setItem("loggedInUser", JSON.stringify({}));

    const requestConfig = { headers: new Headers() } as any;
    const interceptedConfig = await (api.interceptors.request as any).handlers[0].fulfilled(requestConfig);

    expect(interceptedConfig.headers.get("Authorization")).toBeNull();
  });

  it("Deve lidar com JSON inválido no localStorage sem lançar erro", async () => {
    localStorage.setItem("loggedInUser", "texto-invalido-json");

    const consoleErrorSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    const requestConfig = { headers: new Headers() } as any;
    const interceptedConfig = await (api.interceptors.request as any).handlers[0].fulfilled(requestConfig);

    expect(consoleErrorSpy).toHaveBeenCalled();
    expect(interceptedConfig.headers.get("Authorization")).toBeNull();

    consoleErrorSpy.mockRestore();
  });
});
