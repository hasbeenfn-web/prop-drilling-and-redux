import React from "react";
import { useSelector } from "react-redux";

function ReduxGrandChild() {
  const name = useSelector((state) => state.user.name);

  return (
    <div>
      <h2>Redux</h2>
      <p>{name}</p>
    </div>
  );
}

export default ReduxGrandChild;