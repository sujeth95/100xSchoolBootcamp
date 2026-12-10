import { useEffect, useState } from "react";

export default function App() {
    const [usersData, setUsersData] = useState([]);

    useEffect(() => {
        getUsersData();
    }, [])

    async function getUsersData() {
        const url = "https://dummyjson.com/users";
        let response = await fetch(url);
        response = await response.json();
        // console.log(response.users);
        setUsersData(response.users);
    }

    // console.log(usersData);

    return (
        <div>
            <h1 className="text-3xl">Fetch data from API</h1>
            {
                usersData && usersData.map((user) => (
                    <ul key={user.id} className="list-disc pl-6">
                        <li>{user.firstName}</li>
                    </ul>
                ))
            }
        </div>
    )
}