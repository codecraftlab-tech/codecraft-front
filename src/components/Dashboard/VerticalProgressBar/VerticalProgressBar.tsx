interface VerticalProgressBarProps {
  courseName: string;
  progress: number; // 0 a 100
}

export function VerticalProgressBar({
  courseName,
  progress,
}: VerticalProgressBarProps) {
  // Garante que o progresso esteja entre 0 e 100
  const normalizedProgress = Math.max(0, Math.min(100, progress));  
  const barHeight = 190; // Altura fixa da barra em pixels
  const barWidth = 32;  // Largura fixa da barra em pixels
  
  const fillHeight = (normalizedProgress / 128) * barHeight;

  return (
    <div
      className="flex flex-col items-start bg-white rounded-lg shadow-md p-4"
      style={{ width: '100%', height: barHeight + 60 }}  // Definição do tamanho do container
    >
      {/* Texto topo - Exibe a porcentagem de progresso */}
      <div className="mb-2 text-lg font-bold text-gray-700">{normalizedProgress}%</div>

      {/* Barra vertical */}
      <div
        className="relative rounded-md overflow-hidden bg-gray-200"
        style={{ width: `${barWidth}px`, height: `${barHeight}px` }} // Largura e altura da barra
        role="progressbar"
        aria-valuenow={normalizedProgress}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        {/* Preenchimento gradiente */}
        <div
          className="absolute bottom-0 left-0 w-full rounded-md"
          style={{
            height: fillHeight,  // Ajuste da altura do preenchimento
            background: "linear-gradient(to top, #39BFA7, #F27B13)", // Gradiente com as cores trocadas
            transition: "height 0.5s ease", // Transição suave
          }}
        />
      </div>

      {/* Texto base - Exibe o nome do curso */}
      <div className="mt-2 text-center text-base font-semibold text-gray-800">
        {courseName}
      </div>
    </div>
  );
}
