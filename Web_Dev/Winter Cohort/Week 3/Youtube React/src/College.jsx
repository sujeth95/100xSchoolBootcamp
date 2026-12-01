import Student from "./Student";

const College = ({ college }) => {
    // console.log(college);
    return (
        <div style={{ background: "#ccc", padding: "20px", borderBottom: "2px solid black", margin: "20px", borderRadius: "10px" }}>
            <h1>Name: {college.name}</h1>
            <ul>
                <li>
                    <h3>City: {college.city}</h3>
                </li>
                <li>
                    <h3>Website: {college.website}</h3>
                </li>
                <li>
                    <Student student={college.student}/>
                </li>
            </ul>
        </div>
    )
}

export default College;