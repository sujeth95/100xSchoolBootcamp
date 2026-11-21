// REUSE COMPONENT IN LOOP
const User = (props) => {
    return (
        <div style={{border: "1px solid red", padding: "10px", margin: "10px", width: "400px", borderRadius: "10px"}}>
            <h3>Name: <span style={{color: "green"}}>{props.data.name}</span></h3>
            <h3>Age: <span style={{color: "orange"}}>{props.data.age}</span></h3>
            <h3>Email: <span style={{color: "blue"}}>{props.data.email}</span></h3>
        </div>
    )
}

export default User