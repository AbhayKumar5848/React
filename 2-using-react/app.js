import React from "react";
import ReactDOM from "react-dom/client";

const name = "abhay";

function Element1() {
  return (
    <h1 id="first" className="first" style={{ backgroundColor: "green", color: "black" }}>
      MY name is abhay
    </h1>
  );
}

const Element2 = () => {
  return (
    <h1 id="second" style={{ backgroundColor: "green", color: "black" }}>
      how are you {name}
    </h1>
  );
};

const Element3 = () => {
  return (
    <>
      <Element1 />
      <Element2 />
    </>
  );
};

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<Element3 />);

