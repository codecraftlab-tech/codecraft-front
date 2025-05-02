export interface LoggedInUser {
  token: string;
  user: {
    id?: string;
    name?: string;
    email?: string;
  };
}
