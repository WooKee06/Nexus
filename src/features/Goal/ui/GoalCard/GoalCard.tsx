import React from "react";
import styles from "./GoalCard.module.scss";
import { Goal } from "../model/types";

interface GoalCardProps {
  goal: Goal;
}

export const GoalCard: React.FC<GoalCardProps> = ({ goal }) => {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <span>{goal.title}</span>
        <span className={styles.percent}>{goal.progress}%</span>
      </div>
      <div className={styles.progressBar}>
        <div className={styles.fill} style={{ width: `${goal.progress}%` }} />
      </div>
    </div>
  );
};
