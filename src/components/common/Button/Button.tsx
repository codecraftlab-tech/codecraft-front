import { ButtonProps } from "../../../interfaces/ButtonProps";

export function Button({ btn, btnType, font, text, children }: ButtonProps) {
  return (
    <button
      data-testid="app-button"
      className={`${btn} ${btnType} ${font} ${text} }`}
    >
      {children}
    </button>
  );
}
