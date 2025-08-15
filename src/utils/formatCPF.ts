export function formatCPF(value: string): string {
  if (!value) return "";

  let cpf = value.replace(/\D/g, "");
  if (cpf.length > 11) cpf = cpf.slice(0, 11);

  cpf = cpf
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d{1,2})$/, "$1-$2");

  return cpf;
}
