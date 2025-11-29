import styles from "./HomePage.module.scss";
import SideBar from "../../features/SideBar/ui/SideBar";
import PostsList from "../../features/PostsList/ui/PostsList";

const HomePage = () => {
  return (
    <div className={styles["home"]}>
      <SideBar />

      <main className={styles["home__content"]}>
        <div className={styles["home__content--wrapper"]}>
          <PostsList />

          <aside className={styles["home__widgets"]}></aside>
        </div>
      </main>
    </div>
  );
};

export default HomePage;
