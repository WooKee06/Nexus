import { makeAutoObservable } from "mobx";
import { RegisterApi } from "../api/authApi";

class AuthStore {
  user: null | { email: string } = null;
  isLoading = false;
  error: string | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  async register(
    email: string,
    password: string,
    firstName: string,
    lastName: string
  ) {
    this.isLoading = true;

    try {
      const { data } = await RegisterApi.register(
        email,
        firstName,
        password,
        lastName
      );
      this.user = data.user;
    } catch (error) {
      console.log(error);
    } finally {
      this.isLoading = false;
    }
  }
}

export const authStore = new AuthStore();
