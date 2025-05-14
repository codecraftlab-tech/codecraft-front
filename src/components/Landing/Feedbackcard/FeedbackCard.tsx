import { FeedBackCardProps } from "@/interfaces/FeedBackCardProps";

export function FeedBackCard({
  image,
  name,
  description,
  withShadow = false,
}: FeedBackCardProps) {
  return (
    <div
      className={`bg-[#F5F7FA] rounded-[25px] px-6 py-12 w-[417px] text-center flex flex-col items-center
        ${withShadow ? "shadow-lg" : ""}
        `}
    >
      <img src={image} alt={name} className="w-[100px] mb-4" />
      <p className="text-black text-xl font-bold font-inter mb-2">{name}</p>
      <p className="text-gray-700 text-xl font-inter">{description}</p>
    </div>
  );
}
