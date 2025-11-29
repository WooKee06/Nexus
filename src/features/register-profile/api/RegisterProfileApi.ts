import { api } from "@/shared/api";

export const RegisterProfileApi = {
  RegisterProfile: (formData: FormData) => {
    return api.post("/auth/profile", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },
};
