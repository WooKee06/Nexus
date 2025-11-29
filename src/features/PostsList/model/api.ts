import { api } from "../../../shared/api";
import type { Post } from "../type/PostType";

export const GetPosts = async () => {
  const { data } = await api.get<Post[]>("posts");
  return data;
};
