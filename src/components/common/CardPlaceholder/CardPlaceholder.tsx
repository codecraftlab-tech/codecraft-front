type CardPlaceholderProps = {
  width: string;
  height: string;
};

export function CardPlaceholder({ width, height }: CardPlaceholderProps) {
  const baseClasses =
    "bg-[#ffffff] rounded-xl p-4 flex items-center justify-center text-gray-400";

  const combinedClasses = `${baseClasses} ${width} ${height}`;

  return (
    <div className={combinedClasses}>
      <h2>{"Placeholder"}</h2>
    </div>
  );
}
