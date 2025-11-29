"use client";

import React, { useState } from "react";
import { observer } from "mobx-react-lite";
import styles from "./CreatePostForm.module.scss";
import { createPostStore } from "../../model/store";

export const CreatePostForm: React.FC = observer(() => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [images, setImages] = useState<FileList | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setImages(e.target.files);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !description.trim()) return;

    const userId = 1;

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("authorId", String(userId));

    if (images) {
      Array.from(images).forEach((file) => {
        formData.append("images", file);
      });
    }

    const newPost = await createPostStore.submit(formData);
    if (newPost) {
      console.log("✅ Пост создан:", newPost);
      setTitle("");
      setDescription("");
      setImages(null);
    }
  };

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <textarea
        className={styles.textarea}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Что у тебя нового?"
      />
      <textarea
        className={styles.textarea}
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Расскажи подробнее!"
      />
      <input
        className={styles.fileInput}
        type="file"
        multiple
        accept="image/*"
        onChange={handleFileChange}
      />
      <button
        className={styles.button}
        type="submit"
        disabled={createPostStore.isLoading}
      >
        {createPostStore.isLoading ? "Публикация..." : "Опубликовать"}
      </button>
      {createPostStore.error && (
        <p className={styles.error}>{createPostStore.error}</p>
      )}
    </form>
  );
});
