import { api } from "@/shared/api";

export const RegisterApi = {
  register: (
    email: string,
    password: string,
    lastName: string,
    firstName: string
  ) => api.post("/auth/register", { email, password, lastName, firstName }),
};
