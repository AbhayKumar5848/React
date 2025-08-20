
import React from "react";
import ReactDOM from "react-dom/client";

const element1 = React.createElement(
  'h1',
  {key:"1" ,style: { fontSize: "25px", backgroundColor: "blue", color: "white" } },
  "Lets Dance1"
);

const element2 = React.createElement(
  'h1',
  {key:"2" ,style: { fontSize: "25px", backgroundColor: "blue", color: "white" } },
  "Lets Dance2"
);

const div = React.createElement('div', {}, [element1, element2]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(div);
