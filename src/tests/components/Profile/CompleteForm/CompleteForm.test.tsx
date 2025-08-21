import { fireEvent, render, screen } from "@testing-library/react";
import { CompleteForm } from "@/components/Profile/CompleteForm/CompleteForm";
import { beforeEach, describe, expect, it, vi } from "vitest";

const user = {
  id: "1",
  name: "Mauricio",
  email: "teste@test.com",
  cpf: "12345678900",
  phoneNumber: "11999999999",
  birthDate: "1990-01-01T00:00:00.000Z",
  role: "student",
  plan: "basic",
  createdAt: new Date("2025-08-20"),
  image: "",
};

const mockUpdateUser = vi.fn();
vi.mock("@/hooks/useUser", () => ({
  useUser: () => ({ updateUser: mockUpdateUser }),
}));

describe("CompleteForm", () => {
  let onUserUpdateMock: any;
  let onCloseMock: any;

  beforeEach(() => {
    onUserUpdateMock = vi.fn();
    onCloseMock = vi.fn();
    mockUpdateUser.mockReset();
  });

  it("Deve renderizar o formulário com os dados do usuário", () => {
    render(<CompleteForm user={user} onUserUpdate={onUserUpdateMock} onClose={onCloseMock} />);
    expect(screen.getByLabelText(/Nome/i)).toHaveValue("Mauricio");
    expect(screen.getByLabelText(/E-mail/i)).toHaveValue("teste@test.com");
    expect(screen.getByLabelText(/CPF/i)).toHaveValue("12345678900");
  });

  it("Não deve fechar o modal ao clicar dentro", () => {
    render(<CompleteForm user={user} onUserUpdate={onUserUpdateMock} onClose={onCloseMock} />);
    const dialog = screen.getByRole("dialog");
    const modal = dialog.children[1] as HTMLElement;
    fireEvent.mouseDown(modal);
    expect(onCloseMock).not.toHaveBeenCalled();
  });

  it("Deve fechar o modal ao clicar fora", () => {
    render(<CompleteForm user={user} onUserUpdate={onUserUpdateMock} onClose={onCloseMock} />);
    fireEvent.mouseDown(document.body);
    expect(onCloseMock).toHaveBeenCalled();
  });
});
