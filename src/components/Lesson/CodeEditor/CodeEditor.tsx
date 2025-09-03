import { useState } from "react";
import Editor from "@monaco-editor/react";
import { Button } from "@/components/common/Button";
import arrowRight from "@/assets/icons/arrow-right.svg";
import { Toaster } from "react-hot-toast";
import { useRunCode } from "@/hooks/useRunCode";

export function CodeEditor() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("javascript");
  const { runCode, result, loading } = useRunCode();

  const languages = [
    { value: "javascript", label: "JavaScript" },
    { value: "typescript", label: "TypeScript" },
    { value: "python", label: "Python" },
    { value: "java", label: "Java" },
    { value: "csharp", label: "C#" },
  ];

  const handleRunCode = async () => {
    const data = await runCode("3fa85f64-5717-4562-b3fc-2c963f66afa6", "Exemplo de questão", code);

    if (data) {
      console.log("Saída do terminal:", data.terminalOutput);
      console.log("Está correto?", data.isCorrect);
      console.log("Dica:", data.tip);
    }
  };

  return (
    <div className="h-full flex flex-col bg-white text-white rounded-lg shadow">
      <Toaster />
      <div className="p-2 bg-gray-200">
        <select id="language-select" value={language} onChange={(e) => setLanguage(e.target.value)} className="bg-[#F7963D] font-bold p-2 rounded cursor-pointer">
          {languages.map(({ value, label }) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </div>
      <div className="flex-1 h-0 rounded-xl overflow-hidden py-6">
        <Editor
          height="100%"
          language={language}
          theme="vs-white"
          value={code}
          options={{
            fontSize: 18,
            fontFamily: "JetBrains Mono, monospace",
          }}
          onChange={(value) => setCode(value || "")}
        />
      </div>
      <div className="border-b-20 border-gray-200"></div>
      <div className="my-6 flex justify-end gap-4 mr-10">
        <button type="submit" className="relative p-[2px] rounded-full bg-gradient-to-r from-orange-500 via-green-400 to-blue-600 cursor-pointer" onClick={handleRunCode}>
          <span className="rounded-full bg-white px-4 py-2 font-mono text-lg text-black flex items-center gap-2 font-bold">
            {loading ? "Running..." : "Run Code"}
            <img src={arrowRight} alt="arrow icon" className="w-4 h-4" />
          </span>
        </button>
        <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-large" type="submit" style={{ padding: "10px 30px" }} onClick={handleRunCode}>
          Submit
        </Button>
      </div>

      {result && (
        <div className="p-4 text-black">
          <p>
            <strong>Output:</strong> {result.terminalOutput}
          </p>
          <p>
            <strong>Correct:</strong> {result.isCorrect ? "✅" : "❌"}
          </p>
          {result.tip && (
            <p>
              <strong>Dica:</strong> {result.tip}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
