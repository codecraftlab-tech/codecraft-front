import { WhoIsItForCardProps } from "@/interfaces/WhoIsItForCardProps";

export function WhoIsItForCard({
  children,
  className = "",
  withShadow = false,
  image,
  width,
  height,
}: WhoIsItForCardProps) {
  return (
    <div
      className={`flex flex-col items-center justify-items-start h-full gap-4 py-10 px-15 bg-[#F5F7FA] w-[417px] rounded-[25px] 
      ${withShadow ? "shadow-[0_12px_32px_#1D20261A]" : ""} 
      ${className}`}
    >
      <img src={image} alt="Ícone" className={`${width} ${height}`} />
      <span className="block text-[#353535] text-large text-center font-inter">
        {children}
      </span>
    </div>
  );
}
