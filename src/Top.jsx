import React from "react";
import styles from "./Top.module.css";

function Top() {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>Hello Evano 👋</h2>

        <div className={styles.search}>
          <input
            className={styles.searchInput}
            type="text"
            placeholder="Search"
          />
        </div>
      </div>

      <div className={styles.card}>
        <div className={styles.box}>
          <div className={styles.icon}>
            <img src="./img/Group1.svg" alt="group" />
          </div>
          <div className={styles.info}>
            <p>Total Customers</p>
            <h3>5,423</h3>
            <span className={styles.up}>↑ 16% this month</span>
          </div>
        </div>

        <div className={styles.line}></div>

        <div className={styles.box}>
          <div className={styles.icon}>
            <img src="./img/Group2.svg" alt="group" />
          </div>
          <div className={styles.info}>
            <p>Members</p>
            <h3>1,893</h3>
            <span className={styles.down}>↓ 1% this month</span>
          </div>
        </div>

        <div className={styles.line}></div>

        <div className={styles.box}>
          <div className={styles.icon}>
            <img src="./img/Group3.svg" alt="group" />
          </div>

          <div className={styles.info}>
            <p>Active Now</p>
            <h3>189</h3>

            <div className={styles.avatars}>
              <img src="./img/Ellipse58.svg" alt="avatar" />
              <img src="./img/Ellipse59.svg" alt="avatar" />
              <img src="./img/Ellipse60.svg" alt="avatar" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Top;
