"use client";

import * as React from "react";

export interface ILogInProps {}
import styles from "./LogIn.module.scss";
import Link from "next/link";
import { Button } from "@/shared/ui/button";
import { Input } from "@/shared/ui/input";
import { GithubSvg } from "@/shared/assets/icons/GithuhbSvg";
import { GoogleSvg } from "@/shared/assets/icons/GoogleSvg";
import { LoginStore } from "../model/LoginStore";
import { usePathname } from "next/navigation";

export default function LogIn(props: ILogInProps) {
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("send data");
    LoginStore.login(email, password);
  };
  return (
    <div className={styles["sign-up-step"]}>
      <h2 className={styles["sign-up-step__title"]}>Log In Account</h2>
      <p className={styles["sign-up-step__description"]}>
        Enter your personal data to create your account
      </p>

      <div className={styles["sign-up-step__providers"]}>
        <button className={styles["sign-up-step__provider-button"]}>
          <GoogleSvg />
          Google
        </button>
        <button className={styles["sign-up-step__provider-button"]}>
          <GithubSvg />
          GitHub
        </button>
      </div>

      <div className={styles["sign-up-step__or-line"]}>
        <hr />
        <span>or</span>
        <hr />
      </div>

      <form onSubmit={handleSubmit} className={styles["sign-up-step__form"]}>
        <Input
          title={"Email"}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type={"email"}
        />
        <Input
          title={"Password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          type={"password"}
        />
        <Button pathname={"/"}>Next Step</Button>
      </form>

      <p className={styles["sign-up-step__footer"]}>
        Don't you have an account?{" "}
        <Link href="/register" className={styles["sign-up-step__link"]}>
          Sing in
        </Link>
      </p>
    </div>
  );
}
