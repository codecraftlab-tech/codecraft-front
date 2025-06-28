import { LoggedInUser } from "./LoggedInUser";

type SetLoggedInUser = (user: LoggedInUser | null) => void;

export interface AuthContextType {
  loggedInUser: LoggedInUser | null;
  setLoggedInUser: SetLoggedInUser;
  loading: boolean;
}
