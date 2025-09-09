import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, vi, beforeEach, expect, Mock } from "vitest";
import { BrowserRouter } from "react-router-dom";
import { CodeEditor } from "@/components/Lesson/CodeEditor/CodeEditor";
import { useRunCode } from "@/hooks/useRunCode";

vi.mock("@monaco-editor/react", () => ({
  __esModule: true,
  default: ({ value, onChange }: any) => <textarea data-testid="mock-editor" value={value} onChange={(e) => onChange?.(e.target.value)} />,
}));

vi.mock("@/hooks/useRunCode", () => ({
  useRunCode: vi.fn(),
}));

describe("CodeEditor", () => {
  const mockRunCode = vi.fn();

  const mockResult = {
    terminalOutput: "Hello World",
    isCorrect: true,
    tip: "Boa!",
  };

  beforeEach(() => {
    vi.clearAllMocks();
    (useRunCode as Mock).mockReturnValue({
      runCode: mockRunCode,
      result: mockResult,
      loading: false,
    });
  });

  const renderComponent = (props = {}) =>
    render(
      <BrowserRouter>
        <CodeEditor questionId="q1" {...props} />
      </BrowserRouter>
    );

  it("deve renderizar o seletor de linguagem com JavaScript selecionado por padrão", () => {
    renderComponent();
    const select = screen.getByRole("combobox");
    expect(select).toBeInTheDocument();
    expect(select).toHaveValue("javascript");
  });

  it("deve mudar a linguagem ao selecionar outra opção", () => {
    renderComponent();
    const select = screen.getByRole("combobox");
    fireEvent.change(select, { target: { value: "python" } });
    expect(select).toHaveValue("python");
  });

  it("deve chamar runCode ao clicar em Run Code", async () => {
    mockRunCode.mockResolvedValueOnce(mockResult);

    renderComponent();
    const runButton = screen.getByRole("button", { name: /Run Code/i });
    fireEvent.click(runButton);

    await waitFor(() => {
      expect(mockRunCode).toHaveBeenCalledWith("q1", "Exemplo de questão", "");
    });
  });

  it("deve exibir o terminal quando runCode retorna resultado", async () => {
    mockRunCode.mockResolvedValueOnce(mockResult);

    renderComponent();
    const runButton = screen.getByRole("button", { name: /Run Code/i });
    fireEvent.click(runButton);

    await waitFor(() => {
      expect(screen.getByText("Hello World")).toBeInTheDocument();
      expect(screen.getByText(/Correto ✅/)).toBeInTheDocument();
    });
  });

  it("deve mostrar 'Running...' quando loading for true", () => {
    (useRunCode as Mock).mockReturnValue({
      runCode: mockRunCode,
      result: null,
      loading: true,
    });

    renderComponent();

    expect(screen.getByText(/Running.../i)).toBeInTheDocument();
  });

  it("deve resetar terminal e código quando disabled for true", () => {
    const { rerender } = render(
      <BrowserRouter>
        <CodeEditor questionId="q1" />
      </BrowserRouter>
    );

    const editor = screen.getByTestId("mock-editor");
    fireEvent.change(editor, { target: { value: "console.log('test');" } });
    expect(editor).toHaveValue("console.log('test');");

    rerender(
      <BrowserRouter>
        <CodeEditor questionId="q1" disabled />
      </BrowserRouter>
    );

    expect(screen.getByTestId("mock-editor")).toHaveValue("");
  });
});
