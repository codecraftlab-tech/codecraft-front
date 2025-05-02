export interface ButtonProps {
  btn?: string;
  btnType?: string;
  font?: string;
  text?: string;
  src?: string;
  style?: React.CSSProperties;
  url?: string;
  type?: "button" | "submit" | "reset";
  gradientBorder?: boolean;
  children: React.ReactNode;
}
