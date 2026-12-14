import { useState } from "react";

export default function UserAddRoutes() {
    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [email, setEmail] = useState('');

    const createUser = async () => {
        console.log(name, age, email);
        const url = "http://localhost:3000/users";
        let response = await fetch(url, {
            method: 'Post',
            body: JSON.stringify({ name, email, age }),
            contentType: 'application/json'
        });
        response = await response.json();

        if(response){
            alert("New User Added");
        }
    }
    return (
        <div style={{ textAlign: "center" }}>
            <h1>Add New User</h1>
            <input type="text" placeholder="Enter name" onChange={(event) => setName(event.target.value)} />
            <br />
            <br />
            <input type="text" placeholder="Enter age" onChange={(event) => setAge(event.target.value)} />
            <br />
            <br />
            <input type="text" placeholder="Enter email" onChange={(event) => setEmail(event.target.value)} />
            <br />
            <br />
            <button onClick={createUser}>Add User</button>
        </div>
    )
}