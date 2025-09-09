import { useEffect, useState } from "react";
import Editor from "@monaco-editor/react";
import { Button } from "@/components/common/Button";
import arrowRight from "@/assets/icons/arrow-right.svg";
import { Toaster } from "react-hot-toast";
import { useRunCode } from "@/hooks/useRunCode";
import { CodeTerminal } from "../CodeTerminal";
import { CodeEditorProps } from "@/interfaces/CodeEditorProps";

export function CodeEditor({ disabled = false, questionId }: CodeEditorProps) {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("javascript");
  const { runCode, result, loading } = useRunCode();
  const [showTerminal, setShowTerminal] = useState(false);

  const languages = [
    { value: "javascript", label: "JavaScript" },
    { value: "typescript", label: "TypeScript" },
    { value: "python", label: "Python" },
    { value: "java", label: "Java" },
    { value: "csharp", label: "C#" },
  ];

  const handleRunCode = async () => {
    if (disabled || !questionId) return;
    const data = await runCode(questionId, "Exemplo de questão", code);

    if (data) {
      setShowTerminal(true);
    }
  };

  useEffect(() => {
    if (disabled || !questionId) {
      setShowTerminal(false);
      setCode("");
    }
  }, [disabled, questionId]);

  return (
    <div className={`h-full flex flex-col bg-white text-white rounded-lg shadow ${disabled ? "opacity-50" : ""}`}>
      <Toaster />
      <div className="p-2 bg-gray-200">
        <select
          disabled={disabled}
          className={`bg-[#F7963D] font-bold p-2 rounded
            ${disabled ? "cursor-not-allowed" : "cursor-pointer"}`}
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
        >
          {languages.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>
      <div className="flex-1 relative overflow-hidden rounded-t-lg">
        <Editor
          height="100%"
          language={language}
          theme="vs-white"
          value={code}
          options={{
            fontSize: 18,
            fontFamily: "JetBrains Mono, monospace",
            readOnly: disabled,
          }}
          onChange={(value) => setCode(value || "")}
        />
        {showTerminal && result && (
          <div className="absolute bottom-0 left-0 w-full h-48 border-t border-gray-300 z-10">
            <CodeTerminal result={result} />
          </div>
        )}
      </div>
      <div className="border-b-20 border-gray-200"></div>
      <div className="my-6 flex justify-end gap-4 mr-10">
        <button
          type="button"
          disabled={disabled || loading}
          onClick={handleRunCode}
          className={`relative p-[2px] rounded-full bg-gradient-to-r from-orange-500 via-green-400 to-blue-600
            ${disabled || loading ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
        >
          <span className="rounded-full bg-white px-4 py-2 font-mono text-lg text-black flex items-center gap-2 font-bold">
            {loading ? "Running..." : "Run Code"}
            <img src={arrowRight} alt="arrow icon" className="w-4 h-4" />
          </span>
        </button>
        <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-large" type="submit" style={{ padding: "10px 30px" }} onClick={handleRunCode} disabled={disabled || loading} className={`${disabled || loading ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}>
          Submit
        </Button>
      </div>
    </div>
  );
}
