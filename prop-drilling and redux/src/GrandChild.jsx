import React from "react";

function GrandChild({ name }) {
  return (
    <div>
      <h4>GrandChild (Prop Drilling)</h4>
      <p>Name: {name}</p>
    </div>
  );
}

export default GrandChild;