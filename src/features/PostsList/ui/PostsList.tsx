"use client";

import { useEffect, useState } from "react";
import styles from "./PostsList.module.scss";

import { GetPosts } from "../model/api";
import type { Post } from "../type/PostType";

export default function PostsList() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await GetPosts();
        console.log(data);
        setPosts(data);
      } catch (err) {
        console.error("Ошибка загрузки постов:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading || !posts) {
    return <p>Загрузка...</p>;
  }

  return (
    <main className={styles["posts-list"]}>
      {posts?.map((post) => (
        <div key={post.id} className={styles["posts-list__post"]}>
          <div className={styles.postsListPostHeader}>
            <div className={styles.userInfo}>
              <span className={styles.username}>Wookee</span>
            </div>
          </div>

          <div
            className={styles["posts-list__post--img"]}
            style={{
              backgroundImage: `url(http://localhost:3002${post.images})`,
            }}
          ></div>

          <p className={styles["posts-list__post--desciption"]}>
            {post.description}
          </p>
        </div>
      ))}
    </main>
  );
}
