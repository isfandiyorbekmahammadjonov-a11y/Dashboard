import React from "react";
import style from "./Table.module.css";
import users from "./users";
function Table() {
  return (
    <div className={style.container}>
      {/* Sarlavha va Qidiruv qismi */}
      <div className={style.header}>
        <div>
          <h2 className={style.title}>All Customers</h2>
          <p className={style.subtitle}>Active Members</p>
        </div>

        <div className={style.controls}>
          <div className={style.searchWrapper}>
            <input
              type="text"
              placeholder="Search"
              className={style.searchInput}
            />
          </div>
          <div className={style.sortWrapper}>
            <span className={style.sortText}>Short by : </span>
            <select className={style.sortSelect}>
              <option value="newest">Newest</option>
              <option value="oldest">Oldest</option>
            </select>
          </div>
        </div>
      </div>
      <div className={style.tableContainer}>
        <table className={style.table}>
          <thead>
            <tr>
              <th>Customer Name</th>
              <th>Company</th>
              <th>Phone Number</th>
              <th>Email</th>
              <th>Country</th>
              <th className={style.textCenter}>Status</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr>
                <td>{user.name}</td>
                <td>{user.company}</td>
                <td>{user.phoneNumber}</td>
                <td>{user.email}</td>
                <td>{user.country}</td>
                <td className={style.textCenter}>
                  <span
                    className={`${style.badge} ${
                      user.status === "Active" ? style.active : style.inactive
                    }`}
                  >
                    {user.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={style.footer}>
        <p className={style.footerText}>Showing data 1 to 1 of 256K entries</p>
        <div className={style.pagination}>
          <button className={style.pageBtn}>&lt; </button>
          <button className={`${style.pageBtn} ${style.pageActive}`}>1</button>
          <button className={style.pageBtn}>2</button>
          <button className={style.pageBtn}>3</button>
          <button className={style.pageBtn}>4</button>
          <span className={style.dots}>...</span>
          <button className={style.pageBtn}>40</button>
          <button className={style.pageBtn}>&gt;</button>
        </div>
      </div>
    </div>
  );
}
export default Table;
