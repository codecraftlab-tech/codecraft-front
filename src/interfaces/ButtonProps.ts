import { ButtonHTMLAttributes, ReactNode } from "react";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  btn?: string;
  btnType?: string;
  font?: string;
  text?: string;
  src?: string;
  style?: React.CSSProperties;
  url?: string;
  disabled?: boolean;
  type?: "button" | "submit" | "reset";
  gradientBorder?: boolean;
  children: ReactNode;
}
