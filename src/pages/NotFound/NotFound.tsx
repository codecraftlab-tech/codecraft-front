import { Button } from "@/components/common/Button";

export function NotFound() {
  return (
    <div className="flex flex-col justify-center items-center min-h-screen bg-gray-50 p-4">
      <h1 className="text-6xl font-extrabold text-gray-800 mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-gray-700 mb-2">Página Não Encontrada.</h2>
      <p className="text-gray-600 mb-6">A página que você procura não existe.</p>
      <Button btn="btn" btnType="btn-gradient" font="font-mono" text="text-large" url="/">
        Voltar para o início
      </Button>
    </div>
  );
}
