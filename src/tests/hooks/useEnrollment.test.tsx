import { renderHook, act } from "@testing-library/react";
import { useEnrollment } from "@/hooks/useEnrollment";
import { api } from "@/services/api";
import toast from "react-hot-toast";
import { waitFor } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";

vi.mock("@/services/api");
vi.mock("react-hot-toast");

describe("useEnrollment hook", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("deve realizar matrícula com sucesso", async () => {
    (api.put as any).mockResolvedValue({ data: { success: true } });

    const { result } = renderHook(() => useEnrollment());

    act(() => {
      result.current.enroll("course1", "lesson1");
    });

    expect(result.current.loading).toBe(true);

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(api.put).toHaveBeenCalledWith("/api/enrollments/course1/current-lesson", {
      lessonId: "lesson1",
    });

    expect(toast.success).toHaveBeenCalledWith("Matrícula realizada com sucesso!");
  });

  it("deve lidar com erro na matrícula", async () => {
    (api.put as any).mockRejectedValue(new Error("Falha"));

    const { result } = renderHook(() => useEnrollment());

    act(() => {
      result.current.enroll("course1", "lesson1");
    });

    expect(result.current.loading).toBe(true);

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(toast.error).toHaveBeenCalledWith("Erro ao realizar matrícula.");
  });
});
