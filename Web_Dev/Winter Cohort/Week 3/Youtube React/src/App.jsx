import DisplayToggle from "./Header";
import ToDo from "./ToDo";
import Login, { Signup, userVar } from "./UserComponent";
import { createElement, useState } from "react";


function App() {
  const [display, setDisplay] = useState(true);
  //   return (
  //     <div>
  //       <h1>First Component</h1>
  //       <Fruit />
  //       <Colors />

  //       <Login />
  //       <Signup />
  //       <h1>{userVar}</h1>
  //     </div>
  //   )
  // }

  // function Fruit() {
  //   return (
  //     <h1>Apple</h1>
  //   )
  // }

  // function Colors() {
  //   return (
  //     <h1>Red color</h1>
  //   )

  // return createElement("div", { id: "rootDiv" }, "hello div");
  return (
    // <div className="rootOther">Hello Other</div>
    // <ToDo />

    <>
      <h1>Toggle in React JS</h1>
      <button onClick={() => setDisplay(!display)}>Toggle</button>

      {
        display ? <DisplayToggle /> : null
      }
    </>
  )
}

export default App; 