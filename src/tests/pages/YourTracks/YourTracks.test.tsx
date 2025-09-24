// src/tests/pages/YourTracks/YourTracks.test.tsx
import { render, screen } from "@testing-library/react";
import { describe, it, vi, beforeEach, expect } from "vitest";
import * as enrollmentHook from "@/hooks/useEnrollment";
import * as trailsHook from "@/hooks/useTrails";
import * as coursesHook from "@/hooks/useCourses";
import { YourTracks } from "@/pages/YourTracks";
import { MemoryRouter } from "react-router-dom";
import { AuthContext } from "@/contexts/AuthContext";

vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual("react-router-dom");
  return { ...actual, Link: ({ children }: any) => <div>{children}</div> };
});

const mockAuthContextValue = {
  loggedInUser: null,
  loading: false,
  setLoggedInUser: vi.fn(),
  fetchUser: vi.fn(),
};

const renderWithProviders = () =>
  render(
    <AuthContext.Provider value={mockAuthContextValue}>
      <MemoryRouter>
        <YourTracks />
      </MemoryRouter>
    </AuthContext.Provider>
  );

describe("YourTracks", () => {
  beforeEach(() => {
    vi.resetAllMocks();

    vi.spyOn(enrollmentHook, "useEnrollment").mockReturnValue({
      enrollments: [],
      loading: false,
      enrollInCourse: vi.fn(),
      enrollInTrail: vi.fn(),
      updateToNextLesson: vi.fn(),
      fetchEnrollments: vi.fn(),
    });

    vi.spyOn(trailsHook, "useTrails").mockReturnValue({
      trails: [],
      loading: false,
      error: null,
      fetchTrails: vi.fn(),
    });

    vi.spyOn(coursesHook, "useCourses").mockReturnValue({
      courses: [],
      loading: false,
      error: null,
    });
  });

  it("renderiza seções principais", () => {
    renderWithProviders();

    expect(screen.getAllByText(/trilhas/i).length).toBeGreaterThan(0);
    expect(screen.getByText(/suas trilhas ativas/i)).toBeInTheDocument();
    expect(screen.getByText(/novas trilhas para você!/i)).toBeInTheDocument();
    expect(screen.getByText(/cursos matriculados/i)).toBeInTheDocument();
    expect(screen.getByText(/cursos rápidos/i)).toBeInTheDocument();
  });

  it("mostra mensagem de loading para cursos matriculados", () => {
    vi.spyOn(enrollmentHook, "useEnrollment").mockReturnValue({
      enrollments: [],
      loading: true,
      enrollInCourse: vi.fn(),
      enrollInTrail: vi.fn(),
      updateToNextLesson: vi.fn(),
      fetchEnrollments: vi.fn(),
    });

    renderWithProviders();
    expect(screen.getByText(/carregando/i)).toBeInTheDocument();
  });

  it("mostra mensagens de slots vazios quando não há dados", () => {
    renderWithProviders();

    expect(screen.getAllByText(/inscreva-se em mais cursos/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/explore novas trilhas/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/explore novos cursos/i).length).toBeGreaterThan(0);
  });

  it("renderiza links 'Ver todos'", () => {
    renderWithProviders();
    expect(screen.getAllByText(/ver todos/i).length).toBeGreaterThan(0);
  });
});
