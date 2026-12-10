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
import { useEffect, useState } from "react"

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
  const [userData, setUserData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    getUserData();
  }, [])

  const getUserData = async () => {
    const url = "http://localhost:3000/users";
    let response = await fetch(url);
    response = await response.json();
    setUserData(response);
    setLoading(false);
  }

  return (
    <div>
      <h1>Integrate JSON Server API and Loader</h1>
      {
        !loading ?
          userData.map((user) => (
            <ul key={user.id}>
              <li>{user.name}</li>
              <li>{user.age}</li>
              <li>{user.email}</li>
            </ul>
          ))
          : <h1>Data Loading...</h1>
      }
    </div>
  )
}

export default App
