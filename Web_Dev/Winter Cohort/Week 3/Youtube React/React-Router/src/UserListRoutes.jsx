// Routes for User List and Add User UI
import { useEffect, useState } from "react"
import { useNavigate } from "react-router";

export default function UserListRoutes() {
    const [userData, setUserData] = useState([]);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const url = "http://localhost:3000/users";
    useEffect(() => {
        setLoading(true);
        getUserData();
    }, [])

    const getUserData = async () => {
        let response = await fetch(url);
        response = await response.json();
        setUserData(response);
        setLoading(false);
    }

    const deleteUser = async (id) => {
        let response = await fetch(`${url}/${id}`, {
            method: "delete",
            contentType: "application/json"
        });
        response = await response.json();
        if (response) {
            alert("Record Deleted");
            getUserData();
        }
    }

    const editUser = (id) => {
        navigate(`edit/${id}`)
    }

    return (
        <div>
            {
                !loading ?
                    userData.map((user) => (
                        <ul key={user.id}>
                            <li>{user.name}</li>
                            <li>{user.age}</li>
                            <li>{user.email}</li>
                            <li><button onClick={() => deleteUser(user.id)}>Delete</button></li>
                            <li><button onClick={() => editUser(user.id)}>Edit</button></li>
                        </ul>
                    ))
                    : <h1>Data Loading...</h1>
            }
        </div>
    )
}