import { Post } from "@/entities/Post/model/types";
import { api } from "@/shared/api";

export const CreatedPost = async (formData: FormData) => {
  const { data } = await api.post<Post>("posts", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return data;
};
