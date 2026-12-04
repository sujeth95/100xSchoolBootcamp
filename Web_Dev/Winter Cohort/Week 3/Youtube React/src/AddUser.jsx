import { useState } from "react"
// LIFTING STATE UP IN REACT JS

function AddUser(props) {
    
    return (
        <div>
            <h1>Add User</h1>
            <input onChange={(event) => props.setUser(event.target.value)} type="text" placeholder="Enter Username" />
            <hr />
        </div>
    )
}

export default AddUser