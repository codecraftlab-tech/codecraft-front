type CardProps = {
  children: React.ReactNode;
  className?: string;
  withShadow?: boolean;
};

export function Card({
  children,
  className = "",
  withShadow = false,
}: CardProps) {
  return (
    <div
      className={`bg-[#F5F7FA] w-[417px] h-[274px] rounded-[25px] 
        ${withShadow ? "shadow-[0_12px_32px_#1D20261A]" : ""} 
        ${className}`}
    >
      {children}
    </div>
  );
}
