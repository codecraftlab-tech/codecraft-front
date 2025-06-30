export interface InputProps {
  label: string;
  error?: boolean;
  errorMessage?: string;
  type: string;
  placeholder: string;
  value?: string;
  name?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  showToggle?: boolean;
  showPassword?: boolean;
  onTogglePassword?: () => void;
  inputRef?: React.Ref<HTMLInputElement>;
  className?: string;
  toggleIconTop?: string;
}
