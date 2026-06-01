import React from "react";
import styles from "./index.module.css";
import buttons from "./Buttons";
function Left() {
  return (
    <div className={styles.sidebar}>
      <div className={styles.logo}>
        <h2>
          <img src="./img/logo.svg" alt="" />
        </h2>
      </div>

      <ul className={styles.menu}>
        {buttons.map((button) => (
          <li className={styles["menu-item"]}>
            <span>{button.name}</span>
          </li>
        ))}
      </ul>

      <div className={styles["upgrade-card"]}>
        <p>
          Upgrade to PRO to get
          <br />
          access all Features!
        </p>

        <button className={styles["upgrade-btn"]}>Get Pro Now!</button>
      </div>

      <div className={styles.profile}>
        <img src="./img/Ellipse.svg" alt="avatar" />

        <div className={styles["profile-info"]}>
          <h4>Evano</h4>
          <span>Project Manager</span>
        </div>

        <span>⌄</span>
      </div>
    </div>
  );
}

export default Left;
