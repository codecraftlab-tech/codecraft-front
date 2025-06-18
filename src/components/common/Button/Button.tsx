import { Link } from "react-router-dom";
import { ButtonProps } from "@/interfaces/ButtonProps";

export function Button({
  btn,
  btnType,
  font,
  text,
  children,
  src,
  style,
  gradientBorder,
  url,
  type = "button",
  onClick,
}: ButtonProps & { type?: "button" | "submit" | "reset" }) {
  const buttonContent = (
    <button
      type={type}
      data-testid="app-button"
      className={`${btn} ${btnType} ${font} ${text}`}
      style={style}
      onClick={onClick}
    >
      <span
        className={`${
          gradientBorder
            ? "flex items-center justify-center rounded-2xl h-full w-full bg-white px-3 py-2"
            : ""
        }`}
      >
        {src && (
          <img src={src} alt={children?.toString()} className="w-8 mr-2" />
        )}
        {children}
      </span>
    </button>
  );

  return url ? <Link to={url}>{buttonContent}</Link> : buttonContent;
}
