import { RunCodeResponse } from "@/interfaces/RunCodeResponse";

export function CodeTerminal({ result }: { result: RunCodeResponse }) {
  const { terminalOutput, isCorrect, tip } = result;

  return (
    <div className="flex flex-col h-48 bg-black text-green-400 font-mono text-sm rounded-b-lg border-t border-gray-400 overflow-auto">
      <div className="flex-1 overflow-auto p-2">
        {terminalOutput.split("\n").map((line, idx) => (
          <div key={idx}>{line}</div>
        ))}
      </div>
      <div className="border-t border-gray-600 p-2 text-xs text-white">
        <div>Correção: {isCorrect ? "Correto ✅" : "Incorreto ❌"}</div>
        {tip && <div>Dica: {tip}</div>}
      </div>
    </div>
  );
}
