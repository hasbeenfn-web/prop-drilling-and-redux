import React from "react";
import Parent from "./Parent";
import ReduxGrandChild from "./redux/ReduxGrandChild";

function App() {
  return (
    <div>
      <h1>Prop Drilling </h1>
      <Parent />

      <hr />

      <h1>Redux </h1>
      <ReduxGrandChild />
    </div>
  );
}

export default App;