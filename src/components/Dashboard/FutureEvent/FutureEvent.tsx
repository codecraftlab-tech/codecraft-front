import { Event } from "@/interfaces/Event";

export function FutureEvent({ title, location, eventDate, description, image, link }: Event) {
  console.log(link);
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
        <a href={link} target="_blank" rel="noopener noreferrer" className="w-fit group relative">
          <h3 className="font-mono font-extrabold text-xl text-black line-clamp-2 after:content-[' '] after:absolute after:left-0 after:-bottom-0 after:w-0 after:h-[2px] after:bg-black after:transition-all after:duration-300 group-hover:after:w-full">{title}</h3>
        </a>
        <p className="font-inter text-md text-[#6E7485] mt-1">
          {location} - {formatDate(eventDate)}
        </p>
        <p className="font-inter text-xs text-gray-700 mt-2 line-clamp-2">{description}</p>
      </div>
    </div>
  );
}
