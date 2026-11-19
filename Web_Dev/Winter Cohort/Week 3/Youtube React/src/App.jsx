import Login, { Signup, userVar } from "./UserComponent";


function App() {
  return (
    <div>
      <h1>First Component</h1>
      <Fruit />
      <Colors />

      <Login />
      <Signup />
      <h1>{userVar}</h1>
    </div>
  )
}

function Fruit() {
  return (
    <h1>Apple</h1>
  )
}

function Colors() {
  return (
    <h1>Red color</h1>
  )
}

export default App;