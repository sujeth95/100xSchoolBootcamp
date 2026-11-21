import DisplayToggle from "./Header";
import ToDo from "./ToDo";
import Login, { Signup, userVar } from "./UserComponent";
import { createElement, useState } from "react";
import { Wrapper } from "./Wrapper";
import Checkboxes from "../CheckBoxes";


function App() {
  // const [display, setDisplay] = useState(true);
  // //   return (
  // //     <div>
  // //       <h1>First Component</h1>
  // //       <Fruit />
  // //       <Colors />

  // //       <Login />
  // //       <Signup />
  // //       <h1>{userVar}</h1>
  // //     </div>
  // //   )
  // // }

  // // function Fruit() {
  // //   return (
  // //     <h1>Apple</h1>
  // //   )
  // // }

  // // function Colors() {
  // //   return (
  // //     <h1>Red color</h1>
  // //   )

  // // return createElement("div", { id: "rootDiv" }, "hello div");
  // return (
  //   // <div className="rootOther">Hello Other</div>
  //   // <ToDo />

  //   <>
  //     <h1>Toggle in React JS</h1>
  //     <button onClick={() => setDisplay(!display)}>Toggle</button>

  //     {
  //       display ? <DisplayToggle /> : null
  //     }
  //   </>
  // )

  const [count, setCount] = useState(0);
  const [val, setVal] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  return (
    // <div>
    // //   <h1>Multiple condition in React js</h1>
    // //   <button onClick={() => setCount(count + 1)}>Counter</button>
    // //   <br />
    // //   <h1>{
    // //     count !== 0 ? <>Condition {count}</> : "Condition 0"
    // //   }
    // //   </h1>
    // </div>
    // ------------MORE ABOUT PROPS--------------------
    // <div>
    // <h1>Props in React js</h1>
    //   <Wrapper>
    //     <h1>Hello Everyone</h1>
    //   </Wrapper>
    // </div>
    // ---------GET INPUT FIELD VALUE-----------------------
    // <div>
    //   <h1>Get Input field Value</h1>
    //   <input type="text" value={val}onChange={(event) => setVal(event.target.value)} placeholder="Input user name"/>
    //   <button onClick={() => setVal("")}>Clear Value</button>
    //   <h1>{val}</h1>
    // </div>
    // --------CONTROLLED COMPONENT-------------
    // <div>
    //   <h1>Controller Component</h1>
    //   <input type="text" value={name} onChange={(event) => setName(event.target.value)} placeholder="Input name" />
    //   <br />
    //   <br />
    //   <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Enter password" />
    //   <br />
    //   <br />
    //   <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="Enter email"/>
    //   <br />
    //   <br />
    //   <button>Submit</button>

    //   <br />  
    //   <br />  
    //   <button onClick={() => {setName(""), setPassword(""), setEmail("")}}>Clear</button>

    //   <h3>{name}</h3>
    //   <h3>{password}</h3>
    //   <h3>{email}</h3>
    // </div>
    // ---------HANDLING CHECKBOX------------
    <div>
      <h1>Handle Checkbox in React js</h1>
      <Checkboxes />
    </div>
  )
}

export default App; 