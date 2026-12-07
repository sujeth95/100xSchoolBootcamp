import SubjectComponent from "./SubjectContext";

// Context API
function StudentContext({ styleStudent }) {
    return (
        <div style={{ ...styleStudent, backgroundColor: "green" }}>
            <h1>Student Component</h1>
            <SubjectComponent styleSubject={styleStudent}/>
        </div>
    )
}

export default StudentContext;