import { User } from "./User";

export interface LoggedInUser {
  token: string;
  user: User;
  trustedToken?: string;
}
