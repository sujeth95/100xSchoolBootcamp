import { useEffect, useState } from "react";
import { useParams } from "react-router"

export default function UserEditRoute() {
    const { id } = useParams();

    const [name, setName] = useState('');
    const [age, setAge] = useState('');
    const [email, setEmail] = useState('');

    useEffect(() => {
        getUserData()
    }, [])

    const getUserData = async () => {
        const url = `http://localhost:3000/users/${id}`

        let response = await fetch(url);
        response = await response.json();

        setName(response.name)
        setAge(response.age)
        setEmail(response.email)
    }
    return (
        <div style={{ textAlign: "center" }}>
            <h1>Edit User Details</h1>
            <input type="text" defaultValue={name} placeholder="User Name" />
            <br />
            <br />
            <input type="text" defaultValue={age} placeholder="User Age" />
            <br />
            <br />
            <input type="text" defaultValue={email} placeholder="User Email" />
            <br />
            <br />
            <button>Update User</button>
        </div>
    )
}