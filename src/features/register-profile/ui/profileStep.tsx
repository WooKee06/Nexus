import React, { useState, useRef } from "react";
import styles from "./profileStep.module.scss";
import { Input } from "@/shared/ui/input";
import { registerProfileStore } from "../module/RegisterProfileStore";

export default function ProfileStep() {
  const [name, setName] = useState<string>("");
  const [location, setLocation] = useState<string>("");
  const [dateofBirth, setDateofBirth] = useState<string>("");
  const [status, setStatus] = useState<string>("");
  const [privacy, setPrivacy] = useState<boolean>(false);
  const [avatar, setAvatar] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatar(file);

      const reader = new FileReader();
      reader.onload = (e) => {
        setAvatarPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("privacy", privacy.toString());
    formData.append("location", location);
    formData.append("dateofBirth", dateofBirth);
    formData.append("status", status);
    formData.append("name", name);

    if (avatar) {
      formData.append("avatar", avatar);
    }

    console.log("send data with avatar");
    await registerProfileStore.registerProfile(formData);
  };

  const triggerFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className={styles["profile-step"]}>
      <div className={styles["profile-step__avatar-wrapper"]}>
        <input
          ref={fileInputRef}
          type="file"
          id="avatarInput"
          accept="image/*"
          className={styles["profile-step__avatar-input"]}
          onChange={handleAvatarChange}
          style={{ display: "none" }}
        />

        <label
          htmlFor="avatarInput"
          className={styles["profile-step__avatar-placeholder"]}
          onClick={triggerFileInput}
        >
          {avatarPreview ? (
            <img
              src={avatarPreview}
              alt="Avatar preview"
              className={styles["profile-step__avatar-preview"]}
            />
          ) : (
            <span>+</span>
          )}
        </label>

        <button
          type="button"
          className={styles["profile-step__generate-avatar"]}
          onClick={() => alert("Avatar generator not implemented yet")}
        >
          Generate Avatar
        </button>
      </div>

      <form className={styles["profile-step__form"]} onSubmit={handleSubmit}>
        <Input
          title="Nickname"
          type="text"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <Input
          title="Date of Birth"
          type="text"
          value={dateofBirth}
          onChange={(e) => setDateofBirth(e.target.value)}
          required
        />
        <Input
          title="Custom Status"
          type="text"
          placeholder="developer"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        />
        <Input
          title="Location"
          type="text"
          placeholder="Derbent"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <div className="flex gap-2">
          <button type="button" className={styles["profile-step__next-button"]}>
            Back
          </button>
          <button type="submit" className={styles["profile-step__next-button"]}>
            Next Step
          </button>
        </div>
      </form>
    </div>
  );
}
