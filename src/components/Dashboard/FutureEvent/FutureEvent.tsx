import { Event } from "@/interfaces/Event";

export function FutureEvent({ title, location, eventDate, description, image }: Event) {
  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString("pt-BR", {
      day: "numeric",
      month: "long",
    });
  };

  return (
    <div className="bg-white rounded-md shadow-md p-4 flex w-full min-h-[96px]">
      <div className="bg-[#D9D9D9] w-38 h-28 self-center rounded-md flex-shrink-0 overflow-hidden flex items-center justify-center" {...(!image ? { "aria-label": "Imagem do evento indisponível", role: "img" } : {})}>
        {image && <img src={image} alt={title} className="w-full h-full object-cover" />}
        {!image && <span className="text-gray-500 text-xs">Sem imagem</span>}
      </div>

      <div className="ml-4 flex flex-col justify-between flex-1 overflow-hidden">
        <h3 className="font-mono font-extrabold text-xl text-black line-clamp-2">{title}</h3>
        <p className="font-inter text-md text-[#6E7485] mt-1">
          {location} - {formatDate(eventDate)}
        </p>
        <p className="font-inter text-xs text-gray-700 mt-2 line-clamp-2">{description}</p>
      </div>
    </div>
  );
}
