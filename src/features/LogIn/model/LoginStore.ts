import { makeAutoObservable } from "mobx";
import { LoginApi } from "./api";

class Login {
  user: null | { email: string } = null;
  isLoading = false;
  error: string | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  async login(email: string, password: string) {
    this.isLoading = true;

    try {
      const { data } = await LoginApi.login(email, password);
      this.user = data.user;
    } catch (error) {
      console.log(error);
    } finally {
      this.isLoading = false;
    }
  }
}

export const LoginStore = new Login();
