import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Dropdown } from "@/components/Lesson/Dropdown";
import { User } from "lucide-react";

describe("Dropdown", () => {
  const items = ["Item 1", "Item 2", "Item 3"];

  const defaultProps = {
    label: "Usuários",
    items,
    currentIndex: 0,
    isOpen: false,
    onToggle: vi.fn(),
    onSelect: vi.fn(),
    getItemLabel: (item: string) => item,
    icon: User,
    bgColor: "white",
    dropdownColor: "white",
    textColor: "black",
    hoverColor: "blue",
    titleColor: "black",
    onClose: vi.fn(),
    withDividers: true,
  };

  it("Deve renderizar o label e o contador de itens", () => {
    render(<Dropdown {...defaultProps} />);
    expect(screen.getByText(/Usuários/)).toBeInTheDocument();
    expect(screen.getByText("(1/3)")).toBeInTheDocument();
  });

  it("Deve chamar onToggle ao clicar no título", () => {
    render(<Dropdown {...defaultProps} />);
    const header = screen.getByText(/Usuários/);
    fireEvent.click(header);
    expect(defaultProps.onToggle).toHaveBeenCalled();
  });

  it("Deve renderizar os itens quando isOpen = true", () => {
    render(<Dropdown {...defaultProps} isOpen={true} />);
    items.forEach((item) => {
      expect(screen.getByText(item)).toBeInTheDocument();
    });
  });

  it("Deve chamar onSelect e onClose ao clicar em um item", () => {
    render(<Dropdown {...defaultProps} isOpen={true} />);
    const item2 = screen.getByText("Item 2");
    fireEvent.click(item2);
    expect(defaultProps.onSelect).toHaveBeenCalledWith(1);
    expect(defaultProps.onClose).toHaveBeenCalled();
  });

  it("Não deve renderizar lista quando isOpen = false", () => {
    render(<Dropdown {...defaultProps} isOpen={false} />);
    expect(screen.queryByText("Item 1")).not.toBeInTheDocument();
  });
});
