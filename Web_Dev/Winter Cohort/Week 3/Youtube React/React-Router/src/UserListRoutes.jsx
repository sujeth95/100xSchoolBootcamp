// Routes for User List and Add User UI
import { useEffect, useState } from "react"

export default function UserListRoutes() {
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