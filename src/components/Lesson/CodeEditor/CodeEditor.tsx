import { useState } from "react";
import Editor from "@monaco-editor/react";
import { Button } from "@/components/common/Button";
import arrowRight from "@/assets/icons/arrow-right.svg";

export function CodeEditor() {
  const [code, setCode] = useState("");
  const [language, setLanguage] = useState("javascript");

  const languages = [
    { value: "javascript", label: "JavaScript" },
    { value: "typescript", label: "TypeScript" },
    { value: "python", label: "Python" },
    { value: "java", label: "Java" },
    { value: "csharp", label: "C#" },
  ];

  // criar um hook para lidar com a execução do código
  const handleRunCode = async () => {
    try {
      const response = await fetch("/api/run-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, language }),
      });
      if (!response.ok) {
        throw new Error(`Error: ${response.status} ${response.statusText}`);
      }
      const data = await response.json();
      // alterar o state abaixo caso n queira sobrescrever o código
      setCode(data.result);
    } catch (error) {
      console.error("Failed to run code:", error);
      alert("An error occurred while running the code. Please try again.");
    }
  };

  return (
    <div className="h-full flex flex-col bg-white text-white rounded-lg shadow">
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
            Run Code
            <img src={arrowRight} alt="arrow icon" className="w-4 h-4" />
          </span>
        </button>
        <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-large" type="submit" style={{ padding: "10px 30px" }} onClick={handleRunCode}>
          Submit
        </Button>
      </div>
    </div>
  );
}
