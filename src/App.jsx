import React from "react";
import users from "./users";
import Left from "./Left.jsx";
import Top from "./Top";
import style from "./App.module.css";
import Table from "./Table.jsx";
function App() {
  return (
    <>
      <div className={style.container}>
        <Left />
        <div className={style.right}>
          <Top></Top>
          <Table></Table>
        </div>
      </div>
    </>
  );
}

export default App;
