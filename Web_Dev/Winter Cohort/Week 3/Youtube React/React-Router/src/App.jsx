import { Routes, Route, Link, Navigate } from "react-router"
import Home from "./Home"
import About from "./About"
import Login from "./Login"
import NavBar from "./NavBar"
import PageNotFound from "./PageNotFound"
import College from "./College"
import Student from "./Student"
import Department from "./Department"
import Details from "./Details"
import UserList from "./UserList"
import UserDetail from "./UserDetails"
import { React, lazy, Suspense, useActionState, useEffect, useReducer, useState, use } from "react"
import UserListRoutes from "./UserListRoutes"
import UserAddRoutes from "./UserAddRoutes"
import { NavLink } from "react-router"
import UserEditRoute from "./UserEditRoute"
import './App.css'
// import UserLazy from "./UserLazy"
// const UserLazy = lazy(() => import('./UserLazy'))  //used in Lazy Loading in React js

import { fetchData } from "./FetchData"
const userResource = fetchData();

// const emptyData = {  //This object comes under useReducer topic
//   name: '',
//   password: '',
//   email: '',
//   city: '',
//   address: ''
// }

// const reducer = (data, action) => {  //This function comes under useReducer topic.
//   return { ...data, [action.type]: action.val }
// }

function App() {
  // return (
  //   <>
  //     <Routes>
  //       <Route element={<NavBar />}>
  //         <Route path="/" element={<Home />} />
  //         <Route path="/users/list?" element={<UserList />} />
  //         <Route path="/users/:id/:name?" element={<UserDetail />} />

  //         <Route path="/about" element={<About />} />
  //         <Route path="/login" element={<Login />} />
  //       </Route>

  //       <Route path="/college" element={<College />}>
  //         <Route index element={<Student />} />
  //         <Route path="department" element={<Department />} />
  //         <Route path="details" element={<Details />} />
  //       </Route>
  //       {/* <Route path="/*" element={<PageNotFound />} /> */}
  //       <Route path="/*" element={<Navigate to={"/"} />} />

  //     </Routes>
  //   </>
  // )

  // ----- INTEGRATE JSON SERVER API AND LOADER----------
  // const [userData, setUserData] = useState([]);
  // const [loading, setLoading] = useState(false);

  // useEffect(() => {
  //   setLoading(true);
  //   getUserData();
  // }, [])

  // const getUserData = async () => {
  //   const url = "http://localhost:3000/users";
  //   let response = await fetch(url);
  //   response = await response.json();
  //   setUserData(response);
  //   setLoading(false);
  // }

  // return (
  //   <div>
  //     <h1>Make Routes and Pages for Add User and User List UI</h1>
  //     {
  //       !loading ?
  //         userData.map((user) => (
  //           <ul key={user.id}>
  //             <li>{user.name}</li>
  //             <li>{user.age}</li>
  //             <li>{user.email}</li>
  //           </ul>
  //         ))
  //         : <h1>Data Loading...</h1>
  //     }
  //   </div>
  // )

  // -------ROUTES FOR USERLIST AND ADD USER UI---
  // return (
  //   <div>
  //   <ul>
  //     <li style={{display: "flex", width: "400px", justifyContent: "space-around", listStyle: "none", textDecoration: "none"}}>
  //       <NavLink to="/">List</NavLink>
  //       <NavLink to={"/add"}>Add User</NavLink>
  //     </li>
  //   </ul>
  //     {/* <h1>Make Routes and Pages for Add User and User List UI</h1> */}
  //     <Routes>
  //       <Route path="/" element={<UserListRoutes />} />
  //       <Route path="/add" element={<UserAddRoutes />} />
  //       <Route path="/edit/:id" element={<UserEditRoute />}/>
  //     </Routes>
  //   </div>
  // )

  // ----SIMPLE VALIDATION IN REACT JS--------
  //   const [name, setName] = useState('');
  //   const [nameErr, setNameErr] = useState();

  //   // for password
  //   const [password, setPassword] = useState('');
  //   const [passErr, setPassErr] = useState();

  //   const handleName = (event) => {
  //     console.log(event.target.value);
  //     if (event.target.value.length > 5) {
  //       setNameErr("Please enter valid username, only 5 characters allowed");
  //     } else {
  //       setNameErr();
  //     }
  //   }

  //   // HANDLER USED IN VIDEO
  //   const handlePassword = (event) => {
  //     let regex = /^[A-Z0-9]+$/i;  //IMPORTANT Remember this.
  //     if (!regex.test(event.target.value)) {
  //       setPassErr("Please enter valid password, only numbers and alphabet allowed.")
  //     } else {
  //       setPassErr();
  //     }
  //   }

  //   // NOTE: Written by myself to remove the error message when the input box is empty. Which the above handler won't do.
  // //   const handlePassword = (event) => {
  // //   const value = event.target.value;

  // //   if (!value) {
  // //     setPassErr();
  // //     return;
  // //   }

  // //   const regex = /^[A-Z0-9]+$/i;
  // //   setPassErr(
  // //     regex.test(value)
  // //       ? undefined
  // //       : "Please enter a valid password using only letters and numbers."
  // //   );
  // // };

  //   return (
  //     <div style={{ margin: "10px" }}>
  //       <input className={nameErr ? 'error' : ''} type="text" onChange={handleName} placeholder="Enter name" />
  //       <span className="red-color">{nameErr && nameErr}</span>
  //       <br />
  //       <br />
  //       <input className={passErr ? 'error' : ''} type="text" placeholder="Enter password" onChange={handlePassword} />
  //       <span className="red-color">{passErr && passErr}</span>
  //       <br />
  //       <br />
  //       <button disabled={nameErr || passErr}>Login</button>
  //     </div>
  //   )

  // ------VALIDATION WITH USEACTIONSTATE IN REACT-----------
  // const handleLogin = (preData, formData) => {
  //   let name = formData.get('name');
  //   let password = formData.get('password');
  //   let regex = /^[A-Z0-9]+$/i;

  //   if (!name || name.length > 5) {
  //     return { error: 'Name cannot be empty or Name should not contain more then 5 characters.', name, password }
  //   } else if (!regex.test(password)) {
  //     return { error: "Password can contain only number and alphabets. ", name, password }
  //   } else {
  //     return { message: "Login done", name, password }
  //   }

  //   // console.log(name, password);
  // }


  // const [data, action, pending] = useActionState(handleLogin);
  // // console.log(data);

  // return (
  //   <div>
  //     <h1>Validation with useActionState in React</h1>
  //     {
  //       data?.message && <span style={{ color: "green" }}>{data?.message}</span>
  //     }
  //     {
  //       data?.error && <span style={{ color: "red" }}>{data?.error}</span>
  //     }
  //     <form action={action}>
  //       <input defaultValue={data?.name} name='name' type="text" placeholder="Enter user name" />
  //       <br />
  //       <br />
  //       <input defaultValue={data?.password} name="password" type="text" placeholder="Enter user password" />
  //       <br />
  //       <br />
  //       <button>Login</button>
  //     </form>
  //   </div>
  // )

  // ------USEREDUCER HOOK------------

  // const [state, dispatch,] = useReducer(reducer, emptyData);
  // // console.log(state);

  // return (
  //   <div>
  //     <h1>Use Reducer</h1>
  //     <input onChange={(event) => dispatch({ val: event.target.value, type: 'name' })} type="text" placeholder="Enter name" />
  //     <br />
  //     <br />
  //     <input onChange={(event) => dispatch({ val: event.target.value, type: 'password' })} type="text" placeholder="Enter password" />
  //     <br />
  //     <br />
  //     <input onChange={(event) => dispatch({ val: event.target.value, type: 'email' })} type="text" placeholder="Enter email" />
  //     <br />
  //     <br />
  //     <input onChange={(event) => dispatch({ val: event.target.value, type: 'city' })} type="text" placeholder="Enter city" />
  //     <br />
  //     <br />
  //     <input onChange={(event) => dispatch({ val: event.target.value, type: 'address' })} type="text" placeholder="Enter address" />
  //     <br />
  //     <br />

  //     <ul>
  //       <li>Name: {state.name}</li>
  //       <li>Password: {state.password}</li>
  //       <li>Email: {state.email}</li>
  //       <li>City: {state.city}</li>
  //       <li>Address: {state.address}</li>
  //     </ul>

  //     <button onClick={() => console.log(state)}>Add Details</button>
  //   </div>
  // )

  // -----LAZY LOADING IN REACT JS--------
  // const [load, setLoad] = useState(false);

  // return (
  //   <div>
  //     <h1>Lazy Loading</h1>
  //     {
  //       load ? <Suspense fallback={<h3>loading...</h3>}> <UserLazy /></Suspense> : null
  //     }
  //     <button onClick={() => setLoad(true)}>Load User</button>
  //   </div>
  // )

  // -----USEAPI IN REACT JS 19----------
  // return (
  //     <div>
  //       <h1>use API in React js</h1>
  //       <Suspense fallback={<p>Loading...</p>}>
  //         <UsersAPI userResource={userResource} />
  //       </Suspense>
  //     </div>
  //   );
  // }

  // const UsersAPI = ({ userResource }) => {
  //   const userData = use(userResource);
  //   console.log(userData.users);

  //   return (
  //     <div>
  //       <h1>Users List</h1>
  //       {
  //         userData?.users?.map((user) => (
  //           <h1 key={user.id}>{user.firstName}</h1>
  //         ))
  //       }
  //     </div>
  // )


  //------COLOR MIXER----------
  const colors = JSON.parse(localStorage.getItem('color'))

  const [r, setR] = useState(colors && colors.r ? colors.r : 0);
  const [g, setG] = useState(colors && colors.g ? colors.g : 0);
  const [b, setB] = useState(colors && colors.b ? colors.b : 0);

  const save = () => {
    localStorage.setItem("color", JSON.stringify({ r, g, b }));
  }

  return (
    <div>
      <h1>Color Mixer</h1>
      <div style={{ backgroundColor: `rgb(${r},${g},${b})`, height: 200, width: 200, border: "1px solid black", marginLeft: "5px" }}>

      </div>
      <label htmlFor="">Red</label>
      <input value={r} type="range" onChange={(event) => setR(event.target.value)} min={0} max={255} />
      <br />
      <br />
      <label htmlFor="">Green</label>
      <input value={g} type="range" onChange={(event) => setG(event.target.value)} min={0} max={255} />
      <br />
      <br />
      <label>Blue</label>
      <input value={b} type="range" onChange={(event) => setB(event.target.value)} min={0} max={255} />
      <br />
      <br />
      <button style={{ marginLeft: "5px" }} onClick={save}>Save Color Combination</button>
    </div>
  )
}

export default App
