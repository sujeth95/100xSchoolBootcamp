import DisplayToggle from "./Header";
import ToDo from "./ToDo";
import Login, { Signup, userVar } from "./UserComponent";
import { createElement, Fragment, useEffect, useState, useTransition } from "react";
import { Wrapper } from "./Wrapper";
import Checkboxes from "../CheckBoxes";
import User from "./User";
import Clock from "./Clock";
import College from "./College";
import Counter from "./Counter";
import './css/style.css'
import UserProfile from "./userProfile";
import styled from "styled-components";
import { Button } from "react-bootstrap";
import { Alert } from "react-bootstrap";
import { useRef, useActionState, useId } from "react";
import { UserPassFunction } from "./UserPassFunction";
import { UserForwarRef } from "./UserForwardRef"
import { useFormState } from "react-dom";
import { useFormStatus } from "react-dom";
import AddUser from "./AddUser";
import DisplayUser from "./DisplayUser";
import { UserForm } from "./UserForm";
import useToggle from "./useToggle";
import CollegeContext from "./CollegeContext";
import { SubjectContextComponent } from "./ContextData";
import { BrowserRouter, Routes, Route, Link } from "react-router";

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

  // const [count, setCount] = useState(0);
  // const [val, setVal] = useState("");
  // const [name, setName] = useState("");
  // const [password, setPassword] = useState("");
  // const [email, setEmail] = useState("");

  // return (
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
  // <div>
  //   <h1>Handle Checkbox in React js</h1>
  //   <Checkboxes />
  // </div>
  // )
  // ----------HANDLING RADIO AND DROPDOWN------
  // const [gender, setGender] = useState('female');
  // const [city, setCity] = useState("delhi");
  // return (
  //   <div>
  //     <h1>Handle Radio and Dropdown</h1>
  //     <h4>Select Gender</h4>
  //     <input onChange={(event) => setGender(event.target.value)} checked={gender == 'male'} type="radio" name="gender" id="male" value={"male"}/>
  //     <label htmlFor="male">Male</label>
  //     <input onChange={(event) => setGender(event.target.value)} checked={gender == 'female'} type="radio" name="gender" id="female" value="female"/>
  //     <label htmlFor="female">Female</label>
  //     <br />
  //     <h2>Selected Gender: {gender}</h2>
  //     <h4>Select City:</h4>
  //     <select onChange={(event) => setCity(event.target.value)} defaultValue={"delhi"}>
  //       <option value="noida">Noida</option>
  //       <option value="gurgaon">Gurgaon</option>
  //       <option value="delhi">Delhi</option>
  //     </select>

  //     <h2>Selected City: {city}</h2>
  //   </div>
  // )

  // -----------LOOPS IN JSX WITH MAP FUNCTION----------
  // const userData = ['anil', 'Sam', 'peter', 'bruce'];
  // const CollegeData = ['IET', 'IIT', 'NIT'];

  // const userData = [
  //   {
  //     name: "Sujeet",
  //     age: "23",
  //     email: "sujeet@gmail.com",
  //     id: 1
  //   },
  //   {
  //     name: "Sam",
  //     age: "34",
  //     email: "sam@gmail.com",
  //     id: 2
  //   },
  //   {
  //     name: "Peter",
  //     age: "20",
  //     email: "peter@gmail.com",
  //     id: 3
  //   },
  //   {
  //     name: "Bruce",
  //     age: "50",
  //     email: "bruce@gmail.com",
  //     id: 4
  //   }
  // ]


  // return (
  //   <div>
  //     <h1>Loop in JSX with Map Function</h1>
  //     <table border={"2"}>
  //       <thead>
  //         <tr>
  //           <td>Id</td>
  //           <td>Name</td>
  //           <td>Email</td>
  //           <td>Age</td>
  //         </tr>
  //       </thead>
  //       <tbody>
  //         {
  //           userData.map((user) => (  //important
  //             <tr key={user.id}>
  //               <td>{user.id}</td>
  //               <td>{user.name}</td>
  //               <td>{user.email}</td>
  //               <td>{user.age}</td>
  //             </tr>
  //           ))
  //         }
  //       </tbody>
  //     </table>

  //     <h1>Dummy Table</h1>
  //     <table border={"2"}>
  //       <thead>
  //         <tr>
  //           <td>Id</td>
  //           <td>Name</td>
  //           <td>Email</td>
  //           <td>Age</td>
  //         </tr>
  //       </thead>
  //       <tbody>
  //         <tr>
  //           <td>1</td>
  //           <td>Sujeet</td>
  //           <td>sujeet@gmail.com</td>
  //           <td>22</td>
  //         </tr>
  //       </tbody>
  //     </table>
  //   </div>
  // )

  // ---------REUSE COMPONENT IN LOOP-----------

  // const userData = [
  //   {
  //     name: "Sujeet",
  //     age: "23",
  //     email: "sujeet@gmail.com",
  //     id: 1
  //   },
  //   {
  //     name: "Sam",
  //     age: "34",
  //     email: "sam@gmail.com",
  //     id: 2
  //   },
  //   {
  //     name: "Peter",
  //     age: "20",
  //     email: "peter@gmail.com",
  //     id: 3
  //   },
  //   {
  //     name: "Bruce",
  //     age: "50",
  //     email: "bruce@gmail.com",
  //     id: 4
  //   }
  // ]
  // return (
  //   <div>
  //     <h1>Reuse Component in Loop</h1>
  //     {
  //       userData.map((user) => (
  //         <div key={user.id}>
  //           <User data={user}/>
  //         </div>
  //       ))
  //     }
  //   </div>
  // )

  // ----------REACT JS TASK FOR PROPS-----------
  // const [color, setColor] = useState('orange');
  // return (
  //   <div>
  //     <h1>Digital Clock in React js </h1>
  //     <select onChange={(event) => setColor(event.target.value)}>
  //       <option value={"red"}>Red</option>
  //       <option value={"blue"}>Blue</option>
  //       <option value={"green"}>Green</option>
  //       <option value={"orange"}>Orange</option>
  //     </select>
  //     <Clock color={color}/>
  //   </div>
  // )

  // ----------------NESTED LOOPING-----------
  // const collegeData = [
  //   {
  //     name: "BITS Pilani",
  //     city: "Pilani",
  //     website: "www.bits-pilani.ac.in",
  //     student: [
  //       {
  //         name: "Sujeet Oraon",
  //         age: "22",
  //         email: "sujeet@test.com"
  //       },
  //       {
  //         name: "Peter",
  //         age: "20",
  //         email: "peter@test.com"
  //       },
  //       {
  //         name: "Bruce",
  //         age: "25",
  //         email: "bruce@test.com"
  //       }
  //     ]
  //   },
  //   {
  //     name: "IIT Delhi",
  //     city: "Delhi",
  //     website: "www.iitdelhi.com",
  //     student: [
  //       {
  //         name: "Sujeet Oraon",
  //         age: "22",
  //         email: "sujeet@test.com"
  //       },
  //       {
  //         name: "Peter",
  //         age: "20",
  //         email: "peter@test.com"
  //       },
  //       {
  //         name: "Bruce",
  //         age: "25",
  //         email: "bruce@test.com"
  //       }
  //     ]
  //   },
  //   {
  //     name: "KCIET Hisar",
  //     city: "Hisar",
  //     website: "www.kciet.com",
  //     student: [
  //       {
  //         name: "Sujeet Oraon",
  //         age: "22",
  //         email: "sujeet@test.com"
  //       },
  //       {
  //         name: "Peter",
  //         age: "20",
  //         email: "peter@test.com"
  //       },
  //       {
  //         name: "Bruce",
  //         age: "25",
  //         email: "bruce@test.com"
  //       }
  //     ]
  //   }
  // ]

  // return (
  //   <div>
  //     <h1>Nested Looping with Component</h1>
  //     {
  //       collegeData.map((college, index) => (
  //         <div key={index}>
  //           <College college={college} />
  //         </div>
  //       ))
  //     }
  //   </div>
  // )

  // --------------USEEFFECT HOOKS---------
  // const [counter, setCounter] = useState(0);
  // const [data, setData] = useState(0);

  // function counterFunction() {
  //   console.log(`Counter Function ${counter}`);
  // }

  // function callOnce(){
  //   console.log("CallOnce function called");
  // }

  // useEffect(() => {
  //   // callOnce();
  //   counterFunction();
  // }, [counter])

  // return (
  //   <div>
  //     <h1>useEffect Hook</h1>
  //     <button onClick={() => setCounter(counter + 1)}>Counter {counter}</button>
  //     <br />
  //     <br />
  //     <button onClick={() => setData(data + 1)}>Data {data}</button>
  //   </div>
  // )

  // ----------------HANDLE PROPS SIDE EFFECT WITH USEFFECT IN COMPONENT----------------
  // const [count, setCount] = useState(0);
  // const [data, setData] = useState(0);
  // const [display, setDisplay] = useState(true);  //Used for unmounting component life cycle in react

  // return (
  //   <div>
  //     {
  //       display ? <Counter count={count} data={data} /> : null
  //     }
  //     <button onClick={() => { setCount(count + 1) }}>Counter</button>
  //     <br />
  //     <br />
  //     <button onClick={() => { setData(data + 1) }}>Data</button>
  //     <br />
  //     <br />
  //     <button onClick={() => setDisplay(!display)}>Toggle</button>
  //   </div>
  // )


  // ----------EXTERNAL STYLE IN REACT JS----------------

  // return (
  //   <>
  //     <h1 className="heading">External Style</h1>
  //     <div className="container">
  //       <div className="user-card">
  //         <div>
  //           <img className="img-style" src="https://images.pexels.com/photos/39686789/pexels-photo-39686789/free-photo-of-scenic-lake-eibsee-with-alpine-mountains-view.jpeg?cs=tinysrgb&dpr=1&w=500" />
  //         </div>
  //         <div className="text-wrap">
  //           <h4>Sujeet Oraon</h4>
  //           <p>Software Developer</p>
  //         </div>
  //       </div>
  //       <div className="user-card">
  //         <div>
  //           <img className="img-style" src="https://images.pexels.com/photos/39686789/pexels-photo-39686789/free-photo-of-scenic-lake-eibsee-with-alpine-mountains-view.jpeg?cs=tinysrgb&dpr=1&w=500" />
  //         </div>
  //         <div className="text-wrap">
  //           <h4>Sujeet Oraon</h4>
  //           <p>Software Developer</p>
  //         </div>
  //       </div>
  //       <div className="user-card">
  //       <div>
  //         <img className="img-style" src="https://images.pexels.com/photos/39686789/pexels-photo-39686789/free-photo-of-scenic-lake-eibsee-with-alpine-mountains-view.jpeg?cs=tinysrgb&dpr=1&w=500" />
  //       </div>
  //       <div className="text-wrap">
  //         <h4>Sujeet Oraon</h4>
  //         <p>Software Developer</p>
  //       </div>
  //     </div>
  //     <div className="user-card">
  //       <div>
  //         <img className="img-style" src="https://images.pexels.com/photos/39686789/pexels-photo-39686789/free-photo-of-scenic-lake-eibsee-with-alpine-mountains-view.jpeg?cs=tinysrgb&dpr=1&w=500" />
  //       </div>
  //       <div className="text-wrap">
  //         <h4>Sujeet Oraon</h4>
  //         <p>Software Developer</p>
  //       </div>
  //     </div>
  //     <div className="user-card">
  //       <div>
  //         <img className="img-style" src="https://images.pexels.com/photos/39686789/pexels-photo-39686789/free-photo-of-scenic-lake-eibsee-with-alpine-mountains-view.jpeg?cs=tinysrgb&dpr=1&w=500" />
  //       </div>
  //       <div className="text-wrap">
  //         <h4>Sujeet Oraon</h4>
  //         <p>Software Developer</p>
  //       </div>
  //     </div>
  //     <div className="user-card">
  //       <div>
  //         <img className="img-style" src="https://images.pexels.com/photos/39686789/pexels-photo-39686789/free-photo-of-scenic-lake-eibsee-with-alpine-mountains-view.jpeg?cs=tinysrgb&dpr=1&w=500" />
  //       </div>
  //       <div className="text-wrap">
  //         <h4>Sujeet Oraon</h4>
  //         <p>Software Developer</p>
  //       </div>
  //     </div>
  //     </div>
  //   </>
  // )

  //---------------STYLE WITH CSS MODULES-------------------- 
  // return (
  //   <>
  //     <h1>Style with CSS Module in React JS</h1>
  //     <div style={{display: "flex", flexWrap: "wrap"}}>
  //       <UserProfile />
  //       <UserProfile />
  //       <UserProfile />
  //       <UserProfile />
  //       <UserProfile />
  //       <UserProfile />
  //       <UserProfile />
  //       <UserProfile />
  //       <UserProfile />
  //       <UserProfile />
  //       <UserProfile />
  //       <UserProfile />
  //       <UserProfile />
  //       <UserProfile />
  //       <UserProfile />
  //     </div>
  //   </>
  // )

  // ----------STYLED COMPONENTS---------------
  // // const Heading = styled.h1`
  // //   color: red;
  // //   border: 1px solid green;
  // //   border-radius: 5px;
  // //   margin: 20px;
  // //   padding: 10px;
  // //   width: 200px;
  // // `

  // const Heading = styled.h1({
  //   color: 'red',
  //   border: '1px solid green',
  //   borderRadius: '5px',
  //   margin: '20px',
  //   padding: '10px',
  //   width: '250px'
  // })

  // const StyleBtn = styled.button`
  // color: red;
  // width: 130px;
  // height: 40px;
  // margin: 20px;
  // `

  // return (
  //   <>
  //     <h1>Styled Component with React js</h1>
  //     <Heading>Hello Heading</Heading>
  //     <Heading>Hello Heading 2</Heading>
  //     <Heading>Hello Heading 3</Heading>
  //     <StyleBtn>Button</StyleBtn>
  //     <StyleBtn>Login</StyleBtn>
  //     <StyleBtn>Signup</StyleBtn>
  //   </>
  // )

  // ----------ADD BOOTSTRAP IN REACT JS--------------
  // return (
  //   <>
  //     <h1>Add Bootstrap in React js</h1>
  //     <Button>Ok</Button>
  //     <Alert variant="success">Hello, BT installed</Alert>

  //     <Button onClick={() => alert('Bootstrap Button')} variant="danger">Bootstrap Button</Button>
  //     <Button variant="success">Ok</Button>
  //     <Button variant="warning">Ok</Button>
  //     <button onClick={() => alert('Simple Button')}>Simple button</button>

  //   </>
  // )

  // ------------------USEREF HOOK WITH REACT---------------
  // const inputRef = useRef(null);
  // const h1Ref = useRef(null);

  // const inputHandler = () => {
  //   console.log(inputRef);
  //   inputRef.current.focus();
  //   inputRef.current.style.color = 'red';
  //   inputRef.current.placeholder = "Enter password";
  //   inputRef.current.value = "123";
  // }

  // const toggleHandler = () => {
  //   if (inputRef.current.style.display != 'none') {
  //     inputRef.current.style.display = 'none'
  //   } else {
  //     inputRef.current.style.display = 'inline'
  //   }
  // }

  // const h1handler = () => {
  //   if (h1Ref.current.style.color != 'green') {
  //     h1Ref.current.style.color = 'green';
  //   } else {
  //     h1Ref.current.style.color = null;
  //   }
  // }

  // return (
  //   <>
  //     <h1>useRef</h1>
  //     <button onClick={toggleHandler}>Toggle</button>

  //     <input ref={inputRef} type="text" placeholder="Enter user name" />
  //     <button onClick={inputHandler}>Focus on Input Field</button>

  //     <h1 ref={h1Ref}>Code Step by Step</h1>
  //     <button onClick={h1handler}>Handler</button>
  //   </>
  // )

  // ---------------------UNCONTROLLED COMPONENT--------------------------
  // const userRef = useRef();
  // const passwordRef = useRef();

  // const handleForm = (event) => {
  //   event.preventDefault();
  //   const user = document.querySelector("#user").value;
  //   const password = document.querySelector('#password').value;
  //   console.log(user, password);
  // }

  // const handleFormRef = (event) => {
  //   event.preventDefault();
  //   const user = userRef.current.value;
  //   const password = passwordRef.current.value;
  //   console.log("handleFormRef");
  //   console.log(user);
  //   console.log(password);
  // }

  // return (
  //   <>
  //     <h1>Uncontrolled Component</h1>
  //     <form action="" method="post" onSubmit={handleForm}>
  //       <input id="user" type="text" placeholder="Enter username" />
  //       <br />
  //       <br />
  //       <input id="password" type="password" placeholder="Enter password" />
  //       <br />
  //       <br />
  //       <button>Submit</button>
  //     </form>

  //     <hr />
  //     <h1>Uncontrolled Component with useRef</h1>
  //     <form action="" method="post" onSubmit={handleFormRef}>
  //       <input ref={userRef} id="userRef" type="text" placeholder="Enter username" />
  //       <br />
  //       <br />
  //       <input ref={passwordRef} id="passwordRef" type="password" placeholder="Enter password" />
  //       <br />
  //       <br />
  //       <button>Submit with Ref</button>
  //     </form>
  //   </>
  // )

  // ------------------PASS FUNCTION IN COMPONENT AS PROPS-----------------
  // // FIRST PART OF THE TOPIC
  // // return (
  // //   <>
  // //     <UserPassFunction />
  // //     <br />
  // //     <UserPassFunction />
  // //   </>
  // // )

  // // SECOND PART OF THE TOPIC
  // const displayName = (name) => {
  //   alert(name);
  // }

  // const getUser = () => {
  //   alert("get user function call");
  // }
  // return (
  //   <>
  //     <h1>Call Parent component function from child component</h1>
  //     <UserPassFunction displayName={displayName} name="Sujeet" getUser={getUser} />
  //     <UserPassFunction displayName={displayName} name="Ram" getUser={getUser} />
  //     <UserPassFunction displayName={displayName} name="Albert" getUser={getUser} />
  //     <UserPassFunction displayName={displayName} name="Elwin" getUser={getUser} />
  //   </>
  // )

  // --------------FORWARDREF IN REACT---------------
  // const inputRef = useRef(null);

  // const updateInput = () => {
  //   inputRef.current.style.color = "red";
  //   inputRef.current.value = 1000;
  //   inputRef.current.focus();
  // }

  // return (
  //   <>
  //     <h1>Forward Ref</h1>
  //     <UserForwarRef ref={inputRef} />
  //     <button onClick={updateInput}>Update Input field</button>
  //   </>
  // )

  // -------------USEFORM STATUS HOOK IN REACT JS--------------
  // const handleSubmit = async () => {
  //   await new Promise((res) => setTimeout(res, 2000));
  //   console.log("submit");
  // }

  // function CustomerForm() {
  //   const { pending } = useFormStatus();
  //   console.log(pending);

  //   return (
  //     <div>
  //       <input type="text" placeholder="Enter Name" />
  //       <br />
  //       <br />
  //       <input type="password" placeholder="Enter Password" />
  //       <br />
  //       <br />
  //       <button disabled={pending}>{pending ? "Submitting..." : "Submit"}</button>
  //     </div>
  //   )
  // }

  // return (
  //   <div>
  //     <h1>useFormStatus Hook in React js 19</h1>
  //     <form action={handleSubmit}>
  //       <CustomerForm />
  //     </form>
  //   </div>
  // )

  // -----------USETRANSITION HOOK IN REACT----------------
  // const [pending, setPending] = useState(false);

  // --Using useState hook instead of useTransition--
  // const handleButton = async () => {
  //   setPending(true);

  //   await new Promise((res) => {
  //     setTimeout(res, 2000)
  //   })
  //   setPending(false);
  // }

  // -- Using useTransition--
  // const [pending, startTransition] = useTransition();
  // // NOTE: By default pending have a false value.
  // const handleButton = () => {

  //   // NOTE: In React 18 async was not support in startTransition
  //   startTransition(async () => {
  //     await new Promise((res) => {
  //       setTimeout(res, 2000)
  //     })
  //   })

  // }

  // return (
  //   <div>
  //     <h1>useTransition Hook in React js 19</h1>
  //     {/*-- Using useState instead of useTransition --*/}
  //     {/* <button disabled={pending} onClick={handleButton}>Click</button> */}

  //     {/* -- Using useTransition */}
  //     {
  //       pending ?
  //         <img style={{ width: "100px" }} src="https://imgs.search.brave.com/R9hCN21xmfSVK_4afmiyRJd_eS1O3Nxq6YICauau5-I/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS50ZW5vci5jb20v/eWZhRmNzWUJncU1B/QUFBbS9sb2FkaW5n/LWdpZi53ZWJw" /> :
  //         null
  //     }
  //     <button disabled={pending} onClick={handleButton}>Click</button>
  //   </div>
  // )

  // --------------DERIVED STATE IN REACT JS-----------------
  // const [users, setUsers] = useState([]);
  // const [user, setUser] = useState('');

  // const handleAddUsers = () => {
  //   setUsers([...users, user])
  // }

  // const total = users.length;
  // const last = users[users.length - 1];
  // const unique = [...new Set(users)].length; //to find the number of unique users in the array.
  // console.log([...new Set(users)]);

  // return (
  //   <div>
  //     <h2>Total User: {total}</h2>
  //     <h2>Last User: {last} </h2>
  //     <h2>Unique Total User: {unique}</h2>
  //     <input onChange={(event) => setUser(event.target.value)} type="text" placeholder="Add new user" />
  //     <button onClick={handleAddUsers}>Add User</button>

  //     {
  //       users.map((item, index) => (
  //         <h4 key={index}>{item}</h4>
  //       ))
  //     }
  //   </div>
  // );

  // --------LIFTING STATE UP IN REACT JS-----------
  // const [user, setUser] = useState('')

  // return (
  //   <div>
  //     <AddUser setUser={setUser}/>
  //     <DisplayUser user={user}/>
  //   </div>
  // )

  // --------UPDATING OBJECTS IN STATE-------------
  // const [name, setName] = useState('Anil')

  // const [data, setData] = useState({
  //   name: 'Sujeet',
  //   address: {
  //     city: "Delhi",
  //     country: "India"
  //   }
  // })

  // const handleName = (val) => {
  //   data.name = val;
  //   console.log(data);

  //   // setData(data) //This has the same reference so there will be no change in the web page
  //   setData({ ...data }) //The spread operator creates a new object replacing the last object, the changes will be shown in the web page.
  // }

  // const handleCity = (city) => {
  //   data.address.city = city;
  //   console.log(data);

  //   setData({ ...data, address:{...data.address, city} });
  // }

  // return (
  //   <div>
  //     <h1>Updating Objects in State</h1>
  //     {/* <button onClick={handleName}>Update Name</button> */}

  //     <input type="text" placeholder="Update name" onChange={(event) => handleName(event.target.value)} />
  //     <input type="text" placeholder="Upate city" onChange={(event) => handleCity(event.target.value)} />
  //     <h2>Name: {data.name}</h2>
  //     <h2>City: {data.address.city}</h2>
  //     <h2>Country: {data.address.country}</h2>
  //   </div>
  // )

  // ------UPDATING ARRAY IN STATE--------------
  // // const [name, setName] = useState('Sujeet');
  // const [data, setData] = useState([
  //   'anil', 'sam', 'peter'
  // ])

  // const [dataDetails, setDataDetails] = useState([
  //   { name: 'anil', age: 29 },
  //   { name: 'sam', age: 25 },
  //   { name: 'peter', age: 33 }
  // ])

  // const handleUser = (name) => {
  //   data[data.length - 1] = name;
  //   // setData(data)  //NOTE: When we try to update an array or object in a state, we need to add a new copy otherwise they have same address coz of the reference
  //   setData([...data]);
  // }

  // const handleAge = (age) => {
  //   dataDetails[dataDetails.length - 1].age = age;

  //   setDataDetails([...dataDetails]);
  // }

  // const handleDetailedName = (detailName) => {
  //   dataDetails[dataDetails.length - 1].name = detailName;
  //   setDataDetails([...dataDetails]);
  // }

  // return (
  //   <div>
  //     <h1>Updating Array in State</h1>
  //     <input type="text" placeholder="Enter last user name" onChange={(e) => handleUser(e.target.value)} />
  //     {
  //       data.map((item, index) => (
  //         <h3 key={index}>{item}</h3>
  //       ))
  //     }
  //     <hr />
  //     <input type="text" placeholder="Enter last user age" onChange={(e) => handleAge(e.target.value)} />
  //     <br />
  //     <input type="text" placeholder="Enter last user name" onChange={(e) => handleDetailedName(e.target.value)} />

  //     {
  //       dataDetails.map((item, index) => (
  //         <h4 key={index}>{item.name}, {item.age}</h4>
  //       ))
  //     }
  //   </div>
  // )

  // --------USEACTIONSTATE HOOK--------------
  // const handleSubmit = async (previousData, formData) => {
  //   let name = formData.get('name');
  //   let password = formData.get('password');

  //   await new Promise((res) => {
  //     setTimeout(res, 2000)
  //   })

  //   // console.log("handleSubmit called");
  //   // console.log(name);
  //   // console.log(password);

  //   if (name && password) {
  //     return { message: "Data Submitted", name, password }
  //   } else {
  //     return { error: "Failed to Submit. Enter proper data" }
  //   }

  // }

  // const [data, action, pending] = useActionState(handleSubmit, undefined)  //NOTE: undefined is the initial value.
  // // console.log(data);

  // return (
  //   <div>
  //     <h1>useActionState Hook in React js</h1>
  //     <form action={action}>
  //       <input defaultValue={data?.name} type="text" placeholder="Enter name" name="name" />
  //       <br />
  //       <br />
  //       <input defaultValue={data?.password} type="password" placeholder="Enter password" name="password" />
  //       <br />
  //       <br />
  //       <button disabled={pending}>{pending ? "Submitting..." : "Submit Data"}</button>
  //       <br />

  //     </form>
  //     {
  //       data?.error && <span style={{ color: 'red' }}>{data?.error}</span>
  //     }
  //     {
  //       data?.message && <span style={{ color: 'green' }}>{data?.message}</span>
  //     }

  //     <h3>Name: {data?.name}</h3>
  //     <h3>Password: {data?.password}</h3>
  //   </div>
  // )

  // ----------USEID HOOK----------------

  // return (
  //   <div>
  //     <UserForm />
  //     <UserForm />
  //   </div>
  // )

  // -------FRAGMENT IN REACT JS--------
  // return (
  //   <Fragment>
  //     <h1>Fragment in React js</h1>  //This is also a type of object and in JS you cannot return two objects at a time.
  //   </Fragment>
  // )

  // ---------MAKE CUSTOM HOOK------------
  // const [value, toggleValue] = useToggle(true)

  // return (
  //   <div>
  //     <button onClick={toggleValue}>Toggle Heading</button>
  //     <button onClick={() => toggleValue(false)}>Hide Heading</button>
  //     <button onClick={() => toggleValue(true)}>Show Heading</button>
  //     {
  //       value ? <h1>Custom Hooks in React js</h1> : null
  //     }
  //   </div>
  // )

  // ---------CONTEXT API-----------------
  // let styling = { backgroundColor: "yellow", padding: 10 }

  // const [subject, setSubject] = useState("")

  // return (
  //   <div style={styling}>
  //     <SubjectContextComponent.Provider value={subject}>
  //       <select value={subject} onChange={(event) => setSubject(event.target.value)}>
  //         <option value="">Select Subject</option>
  //         <option value="Maths">Maths</option>
  //         <option value="History">History</option>
  //         <option value="English">English</option>
  //       </select>
  //       <button onClick={() => setSubject('')}>Clear Subject</button>
  //       <h1>Context API</h1>
  //       <CollegeContext styling={styling} />
  //     </SubjectContextComponent.Provider>
  //   </div>
  // )

  // ---------REACT ROUTER 7--------------
  return (
    <div>
      <BrowserRouter>
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
      <Link to="/contact">Home</Link>
        <Routes>
          <Route path="/" element={<h1>Home</h1>}/>
          <Route path="/about" element={<h1>About</h1>}/>
          <Route path="/contact" element={<h1>Contact</h1>}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}


export default App; 