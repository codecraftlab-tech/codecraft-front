import { renderHook, act, waitFor } from "@testing-library/react";
import { useEnrollment } from "@/hooks/useEnrollment";
import { api } from "@/services/api";
import toast from "react-hot-toast";
import { vi, describe, it, expect, beforeEach } from "vitest";

vi.mock("@/services/api");

vi.mock("react-hot-toast", () => {
  const toastMock = vi.fn() as any;
  toastMock.error = vi.fn();
  toastMock.success = vi.fn();
  return {
    default: toastMock,
  };
});

describe("useEnrollment hook", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("deve buscar matrículas ao montar o hook", async () => {
    (api.get as any).mockResolvedValue({ data: { enrollments: [{ courseId: "c1" }] } });

    const { result } = renderHook(() => useEnrollment());

    await waitFor(() => {
      expect(result.current.enrollments).toEqual([{ courseId: "c1" }]);
      expect(result.current.loading).toBe(false);
    });
  });

  it("deve matricular em um curso novo", async () => {
    (api.get as any).mockResolvedValue({ data: { enrollments: [] } });
    (api.post as any).mockResolvedValue({ data: { courseId: "c2" } });

    const { result } = renderHook(() => useEnrollment());

    await waitFor(() => {
      expect(result.current.enrollments).toEqual([]);
    });

    await act(async () => {
      await result.current.enrollInCourse("c2");
    });

    await waitFor(() => {
      expect(result.current.enrollments).toContainEqual({ courseId: "c2" });
      expect(toast.success).toHaveBeenCalledWith("Matrícula no curso realizada com sucesso!");
      expect(result.current.loading).toBe(false);
    });
  });

  it("não deve matricular se já inscrito", async () => {
    (api.get as any).mockResolvedValue({ data: { enrollments: [{ courseId: "c3" }] } });

    const { result } = renderHook(() => useEnrollment());

    await waitFor(() => {
      expect(result.current.enrollments).toEqual([{ courseId: "c3" }]);
    });

    await act(async () => {
      await result.current.enrollInCourse("c3");
    });

    await waitFor(() => {
      expect(toast.error).toHaveBeenCalledWith("Você já está matriculado neste curso.");
      expect(api.post as any).not.toHaveBeenCalled();
    });
  });

  it("deve atualizar para a próxima lição", async () => {
    (api.get as any).mockResolvedValue({ data: { enrollments: [{ courseId: "c4", currentLessonId: "l1" }] } });
    (api.patch as any).mockResolvedValue({
      data: { enrollment: { courseId: "c4", currentLessonId: "l2" } },
    });

    const { result } = renderHook(() => useEnrollment());

    await waitFor(() => {
      expect(result.current.enrollments[0].currentLessonId).toBe("l1");
    });

    await act(async () => {
      await result.current.updateToNextLesson("c4");
    });

    await waitFor(() => {
      expect(result.current.enrollments[0].currentLessonId).toBe("l2");
      expect(toast.success).toHaveBeenCalledWith("Avanço para a próxima lição registrado!");
      expect(result.current.loading).toBe(false);
    });
  });
});
