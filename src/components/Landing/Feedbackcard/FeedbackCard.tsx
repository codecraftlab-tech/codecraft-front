type FeedbackCardProps = {
  image: string;
  name: string;
  description: string;
  className?: string;
  withShadow?: boolean;
};

export function FeedbackCard({
  image,
  name,
  description,
  className = "",
  withShadow = false,
}: FeedbackCardProps) {
  return (
    <div
      className={`bg-[#F5F7FA] rounded-[25px] p-6 text-center flex flex-col items-center
        ${withShadow ? "shadow-lg" : ""}
        ${className}`}
    >
      <img src={image} alt={name} className="w-[380px] h-[80px] mb-4" />
      <p className="text-black text-xl --font-inter mb-2">{name}</p>
      <p className="text-gray-700 --font-inter">{description}</p>
    </div>
  );
}

