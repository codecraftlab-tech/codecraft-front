import { LoggedInUser } from "./LoggedInUser";

type SetLoggedInUser = (user: LoggedInUser | null | ((prev: LoggedInUser | null) => LoggedInUser | null)) => void;

export interface AuthContextType {
  loggedInUser: LoggedInUser | null;
  setLoggedInUser: SetLoggedInUser;
  fetchUser: () => Promise<void>;
  loading: boolean;
}
