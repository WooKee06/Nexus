import { api } from "@/shared/api";

export const LoginApi = {
  login: (email: string, password: string) =>
    api.post("/auth/login", { email, password }),
};
