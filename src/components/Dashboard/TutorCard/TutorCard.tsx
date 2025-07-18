interface TutorCardProps {
  name: string;
  trails: string;
  avatarUrl?: string;
}

export function TutorCard({ name, trails, avatarUrl }: TutorCardProps) {
  return (
    <div
      className="bg-white rounded-xl shadow-md p-4 flex w-full h-22 items-center opacity-50 blur-sm hover:blur-none hover:opacity-100 transition duration-300 cursor-not-allowed"
      title="Funcionalidade em desenvolvimento"
    >
      {/* Círculo com a imagem do tutor */}
      <div className="w-16 h-16 rounded-full bg-[#D9D9D9] overflow-hidden flex-shrink-0">
        {avatarUrl && (
          <img
            src={avatarUrl}
            alt={`Foto de ${name}`}
            className="w-full h-full object-cover"
          />
        )}
      </div>

      {/* Informações do tutor */}
      <div className="ml-4">
        <h3 className="font-mono text-[18px] font-semibold text-black">{name}</h3>
        <p className="text-sm text-[#6E7485] mt-1">{trails}</p>
      </div>
    </div>
  );
}
