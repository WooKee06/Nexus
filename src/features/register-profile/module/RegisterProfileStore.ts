import { makeAutoObservable } from "mobx";
import { RegisterProfileApi } from "../api/RegisterProfileApi";

class RegisterProfileStore {
  isLoading = false;
  error: string | null = null;
  user: null | { email: string } = null;

  constructor() {
    makeAutoObservable(this);
  }

  async registerProfile(formData: FormData) {
    this.isLoading = true;
    this.error = null;

    try {
      const { data } = await RegisterProfileApi.RegisterProfile(formData);
      this.user = data.user;
    } catch (error) {
      console.error("Profile registration error:", error);
      this.error = error instanceof Error ? error.message : "Unknown error";
    } finally {
      this.isLoading = false;
    }
  }
}

export const registerProfileStore = new RegisterProfileStore();
