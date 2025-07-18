export interface User {
  id: string;
  name: string;
  email: string;
  cpf: string;
  phoneNumber: string;
  birthDate: string;
  role: string;
  plan: string;
  createdAt: Date;
  image?: string;
}
