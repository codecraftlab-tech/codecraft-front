import { TrailCardProps } from "@/interfaces/TrailCardProps";

export function TrailCard({ trail, isSelected, onClick, onHover, onLeave }: TrailCardProps) {
    return (
        <div onClick={onClick} onMouseEnter={onHover} onMouseLeave={onLeave} className={`group w-76 h-96 rounded-xl cursor-pointer transition-all border-4 ${isSelected ? "border-[#39BFA7]" : "border-transparent"} hover:border-[#39BFA7]`}>
            <div className="flex flex-col items-center justify-between w-full h-full bg-[#F2F2F2] rounded-[10px] py-8 px-4 transition-colors duration-300">
                
                
                <img 
                    src={trail.img}
                    alt={trail.name} 
                    className="w-56 h-56 object-contain" 
                />
                
                <h2 className={`text-2xl font-semibold font-mono transition-colors duration-300 ${isSelected ? "text-[#39BFA7]" : "text-black"} group-hover:text-[#39BFA7]`}>{trail.name}</h2>
            </div>
        </div>
    );
}
