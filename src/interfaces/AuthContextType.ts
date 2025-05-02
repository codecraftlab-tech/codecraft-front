import { LoggedInUser } from "./LoggedInUser";

export interface AuthContextType {
  loggedInUser: LoggedInUser | null;
  setLoggedInUser: (user: LoggedInUser | null) => void;
}
