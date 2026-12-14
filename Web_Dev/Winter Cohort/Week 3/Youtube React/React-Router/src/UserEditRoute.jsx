import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router"

export default function UserEditRoute() {
    const { id } = useParams();

    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [email, setEmail] = useState('');
    const url = `http://localhost:3000/users/${id}`
    const navigate = useNavigate();

    useEffect(() => {
        getUserData()
    }, [])

    const getUserData = async () => {
        let response = await fetch(url);
        response = await response.json();

        setName(response.name)
        setAge(response.age)
        setEmail(response.email)
    }

    const updateUserData = async () => {
        // console.log(name, age, email);
        let response = await fetch(url, {
            method: 'put',
            body: JSON.stringify({ name, age, email })
        })
        response = await response.json();
        // console.log(response);
        if (response) {
            alert("User data updated");
            navigate('/');
        }
    }

    return (
        <div style={{ textAlign: "center" }}>
            <h1>Edit User Details</h1>
            <input type="text" defaultValue={name} onChange={(event) => setName(event.target.value)} placeholder="User Name" />
            <br />
            <br />
            <input type="text" defaultValue={age} onChange={(event) => setAge(event.target.value)} placeholder="User Age" />
            <br />
            <br />
            <input type="text" defaultValue={email} onChange={(event) => setEmail(event.target.value)} placeholder="User Email" />
            <br />
            <br />
            <button onClick={updateUserData}>Update User</button>
        </div>
    )
}