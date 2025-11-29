import { makeAutoObservable, runInAction } from "mobx";
import { CreatedPost } from "./api";
import { Post } from "../../../entities/Post/model/types";

class CreatePostStore {
  isLoading = false;
  error: string | null = null;
  lastCreatedPost: Post | null = null;

  constructor() {
    makeAutoObservable(this);
  }

  async submit(formData: FormData) {
    this.isLoading = true;
    this.error = null;

    try {
      const post = await CreatedPost(formData);
      runInAction(() => {
        this.isLoading = false;
        this.lastCreatedPost = post;
      });
      return post;
    } catch (e: any) {
      runInAction(() => {
        this.error = e.message || "Ошибка при создании поста";
        this.isLoading = false;
      });
      return null;
    }
  }
}

export const createPostStore = new CreatePostStore();
